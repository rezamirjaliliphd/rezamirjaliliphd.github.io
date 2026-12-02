---
layout: page
title: English-to-French translation with T5
description: Fine-tuning T5-small on OPUS Books with mixed-precision training.
img: assets/img/projects/t5-translation.svg
importance: 8
category: Applied ML
github: https://github.com/rezamirjaliliphd/t5-translation-opus
---

Google's T5-small fine-tuned on the OPUS Books English–French parallel corpus, built with
HuggingFace Transformers and the Trainer API.

### Setup

- Prompt-based tokenization in T5's text-to-text format
- FP16 mixed-precision training
- Custom BLEU metric computation via the `evaluate` library

### Results

- **Test BLEU rose from 0.038 to 0.061** after three epochs of fine-tuning
- **Test loss fell from 2.14 to 1.47**

The data are split 90/5/5 into training, validation and test sets; the scores are on the test set.
The notebook's code outputs were cleared before upload, so the figures are recorded in its
markdown cells.

Those BLEU numbers are low in absolute terms, which is the honest result for T5-small fine-tuned
briefly on a literary corpus — OPUS Books is stylistically far from the model's pretraining
distribution, and three epochs is not enough to close that gap. The relative improvement is
the meaningful signal.


### Notebook

<a href="https://colab.research.google.com/github/rezamirjaliliphd/t5-translation-opus/blob/main/t5-translation-opus.ipynb" target="_blank" rel="noopener"><img src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open in Colab"></a>

{::nomarkdown}
{% assign jupyter_path = "assets/jupyter/t5-translation.ipynb" | relative_url %}
{% capture notebook_exists %}{% file_exists assets/jupyter/t5-translation.ipynb %}{% endcapture %}
{% if notebook_exists == "true" %}
  {% jupyter_notebook jupyter_path %}
{% else %}
  <p>The notebook could not be loaded. It is on <a href="https://github.com/rezamirjaliliphd/t5-translation-opus">GitHub</a>.</p>
{% endif %}
{:/nomarkdown}

[Code on GitHub](https://github.com/rezamirjaliliphd/t5-translation-opus)
