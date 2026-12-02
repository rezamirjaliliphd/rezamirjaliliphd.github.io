{% raw %}
```python
import os

import torch
import torch.nn as nn
import torch.nn.functional as F
import torch.optim as optim
import torch.utils.data
import torchvision
from torchvision import datasets
from torchvision import transforms
from torchsummary import summary

!pip install optuna
import optuna
```

```python
DEVICE = torch.device("cuda")  ##'cuda' or 'cpu'
BATCHSIZE = 128
CLASSES = 10   #CLASSES = 10 for cifar10 and 100 for cifar100
DIR = os.getcwd()
EPOCHS = 10
LOG_INTERVAL = 10
N_TRAIN_EXAMPLES = 1000
N_VALID_EXAMPLES = 300
```

```python
def define_model(trial):

    layers = []

    output_channels1 = trial.suggest_int(name="filters_1", low=32, high=64, step=32)
    layers.append(nn.Conv2d(in_channels=3, out_channels=output_channels1, kernel_size=3, stride=1))
    layers.append(nn.BatchNorm2d(output_channels1))
    layers.append(nn.ReLU())
    p1 = trial.suggest_float(name="dropout_l", low=0.2, high=0.4)
    layers.append(nn.Dropout(p1))

    output_channels2 = trial.suggest_int(name="filters_2", low=64, high=128, step=32)
    layers.append(nn.Conv2d(in_channels=output_channels1, out_channels=output_channels2, kernel_size=3, stride=2))
    layers.append(nn.BatchNorm2d(output_channels2))
    layers.append(nn.ReLU())
    p2 = trial.suggest_float(name="dropout_2", low=0.2, high=0.4)
    layers.append(nn.Dropout(p2))

    layers.append(nn.Conv2d(in_channels=output_channels2, out_channels=128, kernel_size=3, stride=2))
    layers.append(nn.BatchNorm2d(128))
    layers.append(nn.ReLU())
    layers.append(nn.Dropout(0.2))

    layers.append(nn.Conv2d(in_channels=128, out_channels=256, kernel_size=3, stride=2))
    layers.append(nn.BatchNorm2d(256))
    layers.append(nn.ReLU())

    layers.append(nn.Flatten())
    output_units1 = trial.suggest_int(name="linear_1", low=128, high=512, step=128)
    layers.append(nn.Linear(256*2*2, output_units1))  #output size found by printing the model detail using summary in torchsummary
    layers.append(nn.Dropout(0.2))
    layers.append(nn.Linear(output_units1, CLASSES))  #CLASSES = 10 for cifar10 and 100 for cifar100
    #cross entropy loss used as loss function, therefore no softmax layer here

    return nn.Sequential(*layers)
```

```python
def get_cifar10():
    # Load cifar10 dataset.

    transform = transforms.Compose(
    [transforms.ToTensor(),
     transforms.Normalize((0.5, 0.5, 0.5), (0.5, 0.5, 0.5))])

    trainset = torchvision.datasets.CIFAR10(root=DIR, train=True,
                                        download=True, transform=transform)

    #split training data into training-80% and validation-20%
    train_set, val_set = torch.utils.data.random_split(trainset, [int(0.8*len(trainset)), int(0.2*len(trainset))])

    train_loader = torch.utils.data.DataLoader(train_set, batch_size=BATCHSIZE,
                                          shuffle=True, num_workers=2)

    valid_loader = torch.utils.data.DataLoader(val_set, batch_size=BATCHSIZE,
                                         shuffle=False, num_workers=2)


    """
    testset = torchvision.datasets.CIFAR10(root=DIR, train=False,
                                       download=True, transform=transform)
    test_loader = torch.utils.data.DataLoader(testset, batch_size=BATCHSIZE,
                                         shuffle=False, num_workers=2)
    """

    return train_loader, valid_loader
```

```python
def objective(trial):

    # Generate the model.
    model = define_model(trial).to(DEVICE)

    # Generate the optimizers.
    optimizer_name = trial.suggest_categorical("optimizer", ["Adam", "RMSprop", "SGD"]) #for hp tuning
    #optimizer_name = "Adam"
    lr = trial.suggest_float("lr", 1e-5, 1e-1, log=True) #for hp tuning
    #lr = 0.001
    optimizer = getattr(optim, optimizer_name)(model.parameters(), lr=lr)
    CEloss = nn.CrossEntropyLoss()  ## this loss object must be used the loop. Directly using nn.CrossEntropyLoss() gives error

    # Get the MNIST dataset.
    train_loader, valid_loader = get_cifar10()

    # Training of the model.
    for epoch in range(EPOCHS):
        model.train()
        for batch_idx, (data, target) in enumerate(train_loader):
            # Limiting training data for faster epochs.
            if batch_idx * BATCHSIZE >= N_TRAIN_EXAMPLES:
                break

            #data, target = data.view(data.size(0), -1).to(DEVICE), target.to(DEVICE)  ## for mnist
            data, target = data.to(DEVICE), target.to(DEVICE)  ## for cifar 10 and 100

            optimizer.zero_grad()
            output = model(data)
            loss = CEloss(output, target)  ## used cross entropy loss
            loss.backward()
            optimizer.step()

        # Validation of the model.
        model.eval()
        correct = 0
        with torch.no_grad():
            val_loss_batch = 0
            for batch_idx, (data, target) in enumerate(valid_loader):
                # Limiting validation data.
                if batch_idx * BATCHSIZE >= N_VALID_EXAMPLES:
                    break
                #data, target = data.view(data.size(0), -1).to(DEVICE), target.to(DEVICE)  ## for mnist
                data, target = data.to(DEVICE), target.to(DEVICE)  ## for cifar 10 and 100
                output = model(data)
                # Get the index of the max log-probability.
                pred = output.argmax(dim=1, keepdim=True)
                correct += pred.eq(target.view_as(pred)).sum().item()

                val_loss_batch += CEloss(output, target).item()  ## used cross entropy loss

        accuracy = correct / min(len(valid_loader.dataset), N_VALID_EXAMPLES)
        #val_loss_epoch = val_loss_batch / min(len(valid_loader.dataset), N_VALID_EXAMPLES)

        trial.report(accuracy, epoch)
        #trial.report(val_loss_epoch, epoch)

        # Handle pruning based on the intermediate value.
        if trial.should_prune():
            raise optuna.exceptions.TrialPruned()

    return accuracy #val_loss_epoch
```

```python
if __name__ == "__main__":
    study = optuna.create_study(direction="maximize")  # 'maximize' because objective function is returning accuracy
    #study = optuna.create_study(direction="minimize")  # 'minimize' because objective function is returning loss
    study.optimize(objective, n_trials=30, timeout=600)

    pruned_trials = [t for t in study.trials if t.state == optuna.trial.TrialState.PRUNED]
    complete_trials = [t for t in study.trials if t.state == optuna.trial.TrialState.COMPLETE]

    print("Study statistics: ")
    print("  Number of finished trials: ", len(study.trials))
    print("  Number of pruned trials: ", len(pruned_trials))
    print("  Number of complete trials: ", len(complete_trials))

    print("Best trial:")
    trial = study.best_trial

    print("  Value: ", trial.value)

    print("  Params: ")
    for key, value in trial.params.items():
        print("    {}: {}".format(key, value))
```

```text
[I 2024-05-06 03:24:14,123] A new study created in memory with name: no-name-a0c4d402-1751-4d13-9033-016a82c9b587
[I 2024-05-06 03:24:22,421] Trial 0 finished with value: 0.5233333333333333 and parameters: {'filters_1': 32, 'dropout_l': 0.3884543192791649, 'filters_2': 128, 'dropout_2': 0.32675975482842734, 'linear_1': 256, 'optimizer': 'Adam', 'lr': 0.0007085570034905948}. Best is trial 0 with value: 0.5233333333333333.
[I 2024-05-06 03:24:31,155] Trial 1 finished with value: 0.5666666666666667 and parameters: {'filters_1': 64, 'dropout_l': 0.2525825551345993, 'filters_2': 96, 'dropout_2': 0.20580845049839136, 'linear_1': 512, 'optimizer': 'Adam', 'lr': 0.00034617732389021107}. Best is trial 1 with value: 0.5666666666666667.
[I 2024-05-06 03:24:39,876] Trial 2 finished with value: 0.33666666666666667 and parameters: {'filters_1': 32, 'dropout_l': 0.23481806990039553, 'filters_2': 96, 'dropout_2': 0.20999919306901535, 'linear_1': 512, 'optimizer': 'Adam', 'lr': 4.233582036064346e-05}. Best is trial 1 with value: 0.5666666666666667.
[I 2024-05-06 03:24:47,475] Trial 3 finished with value: 0.3933333333333333 and parameters: {'filters_1': 32, 'dropout_l': 0.25112905478152847, 'filters_2': 96, 'dropout_2': 0.23758161821668722, 'linear_1': 256, 'optimizer': 'RMSprop', 'lr': 8.069917725107065e-05}. Best is trial 1 with value: 0.5666666666666667.
[I 2024-05-06 03:24:56,103] Trial 4 finished with value: 0.44333333333333336 and parameters: {'filters_1': 64, 'dropout_l': 0.23069106251736005, 'filters_2': 96, 'dropout_2': 0.2196062200568732, 'linear_1': 256, 'optimizer': 'RMSprop', 'lr': 5.219319131293276e-05}. Best is trial 1 with value: 0.5666666666666667.
[I 2024-05-06 03:25:04,720] Trial 5 finished with value: 0.45 and parameters: {'filters_1': 64, 'dropout_l': 0.3558726431002804, 'filters_2': 64, 'dropout_2': 0.21936492985465694, 'linear_1': 384, 'optimizer': 'Adam', 'lr': 0.0013479500955917607}. Best is trial 1 with value: 0.5666666666666667.
[I 2024-05-06 03:25:09,695] Trial 6 pruned. 
[I 2024-05-06 03:25:11,267] Trial 7 pruned. 
[I 2024-05-06 03:25:12,830] Trial 8 pruned. 
[I 2024-05-06 03:25:18,991] Trial 9 pruned. 
[I 2024-05-06 03:25:22,688] Trial 10 pruned. 
... (21 lines omitted) ...
  Number of pruned trials:  18
  Number of complete trials:  12
Best trial:
  Value:  0.5833333333333334
  Params: 
    filters_1: 64
    dropout_l: 0.3009936669709093
    filters_2: 128
    dropout_2: 0.26296603931076695
    linear_1: 128
    optimizer: Adam
    lr: 0.00212881609086277
```

```python
study.best_trial
```

```text
FrozenTrial(number=19, state=TrialState.COMPLETE, values=[0.5833333333333334], datetime_start=datetime.datetime(2024, 5, 6, 3, 25, 50, 167627), datetime_complete=datetime.datetime(2024, 5, 6, 3, 25, 58, 959660), params={'filters_1': 64, 'dropout_l': 0.3009936669709093, 'filters_2': 128, 'dropout_2': 0.26296603931076695, 'linear_1': 128, 'optimizer': 'Adam', 'lr': 0.00212881609086277}, user_attrs={}, system_attrs={}, intermediate_values={0: 0.22666666666666666, 1: 0.30333333333333334, 2: 0.23, 3: 0.38666666666666666, 4: 0.43, 5: 0.4633333333333333, 6: 0.51, 7: 0.5666666666666667, 8: 0.5166666666666667, 9: 0.5833333333333334}, distributions={'filters_1': IntDistribution(high=64, log=False, low=32, step=32), 'dropout_l': FloatDistribution(high=0.4, log=False, low=0.2, step=None), 'filters_2': IntDistribution(high=128, log=False, low=64, step=32), 'dropout_2': FloatDistribution(high=0.4, log=False, low=0.2, step=None), 'linear_1': IntDistribution(high=512, log=False, low=128, step=128), 'optimizer': CategoricalDistribution(choices=('Adam', 'RMSprop', 'SGD')), 'lr': FloatDistribution(high=0.1, log=True, low=1e-05, step=None)}, trial_id=19, value=None)
```

The four Optuna visualizations below are interactive Plotly charts. They are not shown on this page; open the notebook in Colab to run them.

```python
optuna.visualization.plot_optimization_history(study)
```

```python
optuna.visualization.plot_param_importances(study) ## this is important to figure out which hp is important
```

```python
optuna.visualization.plot_slice(study)   ## this gives a clear picture
```

```python
optuna.visualization.plot_parallel_coordinate(study)
```

```python
def define_best_model():

    layers = []


    layers.append(nn.Conv2d(in_channels=3, out_channels=64, kernel_size=3, stride=1))
    layers.append(nn.BatchNorm2d(64))
    layers.append(nn.ReLU())
    layers.append(nn.Dropout(0.3009936669709093))

    layers.append(nn.Conv2d(in_channels=64, out_channels=128, kernel_size=3, stride=2))
    layers.append(nn.BatchNorm2d(128))
    layers.append(nn.ReLU())
    layers.append(nn.Dropout(0.26296603931076695))

    layers.append(nn.Conv2d(in_channels=128, out_channels=128, kernel_size=3, stride=2))
    layers.append(nn.BatchNorm2d(128))
    layers.append(nn.ReLU())
    layers.append(nn.Dropout(0.2))

    layers.append(nn.Conv2d(in_channels=128, out_channels=256, kernel_size=3, stride=2))
    layers.append(nn.BatchNorm2d(256))
    layers.append(nn.ReLU())

    layers.append(nn.Flatten())
    layers.append(nn.Linear(256*2*2, 128))  #output size found by printing the model detail using summary in torchsummary
    layers.append(nn.Dropout(0.2))
    layers.append(nn.Linear(128, CLASSES))  #CLASSES = 10 for cifar10 and 100 for cifar100
    #cross entropy loss used as loss function, therefore no softmax layer here

    return nn.Sequential(*layers)
```

```python
''' filters_1: 64
  dropout_l: 0.3009936669709093
  filters_2: 128
  dropout_2: 0.26296603931076695
  linear_1: 128
  optimizer: Adam
  lr: 0.00212881609086277 '''
```

```text
' filters_1: 64\n dropout_l: 0.3009936669709093\n filters_2: 128\n dropout_2: 0.26296603931076695\n linear_1: 128\n optimizer: Adam\n lr: 0.00212881609086277 '
```

```python
model = define_best_model().to(DEVICE)
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=0.00212881609086277)
CEloss = nn.CrossEntropyLoss()  ## this loss object must be used the loop. Directly using nn.CrossEntropyLoss() gives error

    # Get the MNIST dataset.
train_loader, valid_loader = get_cifar10()

    # Training of the model.
for epoch in range(EPOCHS):
    model.train()
    for batch_idx, (data, target) in enumerate(train_loader):
        # Limiting training data for faster epochs.
        if batch_idx * BATCHSIZE >= N_TRAIN_EXAMPLES:
            break

        #data, target = data.view(data.size(0), -1).to(DEVICE), target.to(DEVICE)  ## for mnist
        data, target = data.to(DEVICE), target.to(DEVICE)  ## for cifar 10 and 100

        optimizer.zero_grad()
        output = model(data)
        loss = CEloss(output, target)  ## used cross entropy loss
        loss.backward()
        optimizer.step()

    # Validation of the model.
    model.eval()
    correct = 0
    with torch.no_grad():
        val_loss_batch = 0
        for batch_idx, (data, target) in enumerate(valid_loader):
            # Limiting validation data.
            if batch_idx * BATCHSIZE >= N_VALID_EXAMPLES:
                break
            #data, target = data.view(data.size(0), -1).to(DEVICE), target.to(DEVICE)  ## for mnist
            data, target = data.to(DEVICE), target.to(DEVICE)  ## for cifar 10 and 100
            output = model(data)
            # Get the index of the max log-probability.
            pred = output.argmax(dim=1, keepdim=True)
            correct += pred.eq(target.view_as(pred)).sum().item()

            val_loss_batch += CEloss(output, target).item()  ## used cross entropy loss

    accuracy = correct / min(len(valid_loader.dataset), N_VALID_EXAMPLES)
    #val_loss_epoch = val_loss_batch / min(len(valid_loader.dataset), N_VALID_EXAMPLES)

        # trial.report(accuracy, epoch)
        # #trial.report(val_loss_epoch, epoch)

        # # Handle pruning based on the intermediate value.
        # if trial.should_prune():
        #     raise optuna.exceptions.TrialPruned()
```
{% endraw %}
