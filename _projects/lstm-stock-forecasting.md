---
layout: page
title: stock price forecasting with LSTM
description: An LSTM trained on eight years of AAPL data, judged on direction rather than on loss.
img: assets/img/projects/lstm-forecasting.svg
importance: 6
category: Applied ML
github: https://github.com/rezamirjaliliphd/lstm-stock-prediction
---

A recurrent model trained on Apple daily closing prices from January 2016 to April 2024
(2,093 trading days), with data pulled from the Yahoo Finance API.

### What it does

- Five-day lag windows turn the price series into supervised sequences
- Prices scaled to [−1, 1]; chronological 80/20 train/test split, so the test period comes after training
- A stacked LSTM with a dense output head, built in Keras (default: 3 layers, 64 units, dropout 0.3)

### Sensitivity study

Each of six hyperparameters (layers, units, dropout, learning rate, batch size, epochs) was
varied one at a time around the default, giving 15 trained configurations. Each was scored by
MSE, MAE and RMSE on scaled training and test data; the comparison is shown as plots in the
notebook.

A model tuned only on squared error can score well by lagging the series by one day, because
tomorrow's price is close to today's. Reporting dollar-scale error and directional accuracy
against a naive baseline is the natural next step.


### Notebook

<a href="https://colab.research.google.com/github/rezamirjaliliphd/lstm-stock-prediction/blob/main/Lstm%20apple%20stock.ipynb" target="_blank" rel="noopener"><img src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open in Colab"></a>

{::nomarkdown}
{% assign jupyter_path = "assets/jupyter/lstm-stock-forecasting.ipynb" | relative_url %}
{% capture notebook_exists %}{% file_exists assets/jupyter/lstm-stock-forecasting.ipynb %}{% endcapture %}
{% if notebook_exists == "true" %}
  {% jupyter_notebook jupyter_path %}
{% else %}
  <p>The notebook could not be loaded. It is on <a href="https://github.com/rezamirjaliliphd/lstm-stock-prediction">GitHub</a>.</p>
{% endif %}
{:/nomarkdown}

[Code on GitHub](https://github.com/rezamirjaliliphd/lstm-stock-prediction)
