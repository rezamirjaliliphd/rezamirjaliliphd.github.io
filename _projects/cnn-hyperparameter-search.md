---
layout: page
title: CNN hyperparameter search on CIFAR-10
description: Optuna-driven tuning of a convolutional network, optimising for search efficiency rather than raw accuracy.
img: assets/img/projects/cnn-optuna.svg
importance: 7
category: Applied ML
github: https://github.com/rezamirjaliliphd/cnn-optuna-cifar10
---

Hyperparameter optimization for a convolutional network on CIFAR-10, using PyTorch and Optuna.

The search runs on a _reduced_ dataset (1,000 training images and 300 validation images per
trial), so the experiment measures how efficiently the search finds good configurations rather
than how well a CNN can fit all of CIFAR-10. A separate baseline CNN is trained on the full
training set for reference.

### Search space

- Dropout rate
- Optimizer choice across Adam, SGD, and RMSprop
- Learning rate range search
- Trial pruning for faster convergence

### Results

- **Baseline CNN:** 77.8% peak validation accuracy within 10 epochs (45,000 training and
  5,000 validation images).
- **Optuna search:** 30 trials, 18 pruned early; the best trial reached 58.3% validation
  accuracy on the 300-image subset.
- **Pruning:** the search took 148 seconds, against an estimated 256 seconds had all 30 trials
  run to completion, about 42% less.

Pruning does most of the work here: weak trials are stopped after a few epochs instead of
running to the end.


### Notebook: baseline CNN

<a href="https://colab.research.google.com/github/rezamirjaliliphd/cnn-optuna-cifar10/blob/main/Cfar10%20CNN.ipynb" target="_blank" rel="noopener"><img src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open in Colab"></a>

{::nomarkdown}
{% assign jupyter_path = "assets/jupyter/cifar10-cnn-baseline.ipynb" | relative_url %}
{% capture notebook_exists %}{% file_exists assets/jupyter/cifar10-cnn-baseline.ipynb %}{% endcapture %}
{% if notebook_exists == "true" %}
  {% jupyter_notebook jupyter_path %}
{% else %}
  <p>The notebook could not be loaded. It is on <a href="https://github.com/rezamirjaliliphd/cnn-optuna-cifar10">GitHub</a>.</p>
{% endif %}
{:/nomarkdown}

### Notebook: Optuna search

<a href="https://colab.research.google.com/github/rezamirjaliliphd/cnn-optuna-cifar10/blob/main/cfar10%20optuna%20tune%20hyperparameter.ipynb" target="_blank" rel="noopener"><img src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open in Colab"></a>

{::nomarkdown}
{% assign jupyter_path = "assets/jupyter/cifar10-optuna-search.ipynb" | relative_url %}
{% capture notebook_exists %}{% file_exists assets/jupyter/cifar10-optuna-search.ipynb %}{% endcapture %}
{% if notebook_exists == "true" %}
  {% jupyter_notebook jupyter_path %}
{% else %}
  <p>The notebook could not be loaded. It is on <a href="https://github.com/rezamirjaliliphd/cnn-optuna-cifar10">GitHub</a>.</p>
{% endif %}
{:/nomarkdown}

[Code on GitHub](https://github.com/rezamirjaliliphd/cnn-optuna-cifar10)
