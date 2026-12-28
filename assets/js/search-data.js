// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Peer-reviewed articles, preprints, and work in progress, in reverse chronological order. Also on Google Scholar and ORCID.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Research on exact and learning-augmented optimization, alongside applied machine learning work.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Education, research experience, publications, and technical skills. The PDF version is linked from the icon on the right.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-earned-the-nvidia-certifications-in-cuda-c-c-programming-and-deep-learning-fundamentals",
          title: 'Earned the NVIDIA certifications in CUDA C/C++ Programming and Deep Learning Fundamentals.',
          description: "",
          section: "News",},{id: "news-completed-the-mlops-and-llmops-specializations-at-duke-university",
          title: 'Completed the MLOps and LLMOps specializations at Duke University.',
          description: "",
          section: "News",},{id: "news-new-preprint-on-arxiv-resource-based-time-and-cost-prediction-in-project-networks-applying-graph-neural-networks-to-project-scheduling",
          title: 'New preprint on arXiv: Resource-Based Time and Cost Prediction in Project Networks, applying...',
          description: "",
          section: "News",},{id: "news-defended-my-ph-d-in-industrial-engineering-at-the-university-of-houston-the-degree-was-conferred-on-august-21-2026-tada",
          title: 'Defended my Ph.D. in Industrial Engineering at the University of Houston; the degree...',
          description: "",
          section: "News",},{id: "news-started-as-a-research-scientist-associate-at-the-systems-optimization-and-computing-laboratory-university-of-houston",
          title: 'Started as a Research Scientist Associate at the Systems Optimization and Computing Laboratory,...',
          description: "",
          section: "News",},{id: "news-submitted-delayed-floor-smoothing-and-chvátal-gomory-closures-of-packing-polyhedra-to-operations-research-letters",
          title: 'Submitted “Delayed Floor Smoothing and Chvátal–Gomory Closures of Packing Polyhedra” to Operations Research...',
          description: "",
          section: "News",},{id: "news-new-project-pages-exact-maximum-margin-clustering-dual-prices-in-column-generation-exact-pricing-for-many-origin-destination-pairs-and-data-driven-distribution-network-design",
          title: 'New project pages: exact maximum-margin clustering, dual prices in column generation, exact pricing...',
          description: "",
          section: "News",},{id: "projects-cnn-hyperparameter-search-on-cifar-10",
          title: 'CNN hyperparameter search on CIFAR-10',
          description: "Optuna-driven tuning of a convolutional network, optimising for search efficiency rather than raw accuracy.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cnn-hyperparameter-search/";
            },},{id: "projects-data-driven-distribution-network-design",
          title: 'data-driven distribution network design',
          description: "Forecasting, stochastic demand scenarios and facility optimization for where a company should run distribution, done for an industry partner under NDA.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/distribution-network-design/";
            },},{id: "projects-choosing-dual-prices-in-column-generation",
          title: 'choosing dual prices in column generation',
          description: "When many dual prices give the same bound, which one a column generator uses changes how long the solve takes.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dual-prices-column-generation/";
            },},{id: "projects-learned-path-construction-for-espprc-pricing",
          title: 'learned path construction for ESPPRC pricing',
          description: "A graph neural network policy, trained with REINFORCE, that builds resource-feasible negative reduced-cost paths for column-generation pricing.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/espprc-gnn-rl/";
            },},{id: "projects-learning-cutting-planes",
          title: 'learning cutting planes',
          description: "Deep Q-learning for generating Chvátal–Gomory cuts, plus a hybrid inequality family.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/learning-cutting-planes/";
            },},{id: "projects-learning-to-price",
          title: 'learning to price',
          description: "Deep reinforcement learning that chooses which pricing subproblems from the pool to solve in each column-generation round.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/learning-to-price/";
            },},{id: "projects-stock-price-forecasting-with-lstm",
          title: 'stock price forecasting with LSTM',
          description: "An LSTM trained on eight years of AAPL data, judged on direction rather than on loss.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lstm-stock-forecasting/";
            },},{id: "projects-exact-maximum-margin-clustering",
          title: 'exact maximum-margin clustering',
          description: "Proving that a maximum-margin clustering is optimal, not just good, on instances where a commercial solver&#39;s compact model cannot.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/maximum-margin-clustering/";
            },},{id: "projects-support-vehicle-drone-routing",
          title: 'support-vehicle drone routing',
          description: "An exact branch-price-and-cut algorithm that aggregates sortie columns across identical drones, and what it shows about sortie flexibility, hovering and support-only operation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/mothership-drone-routing/";
            },},{id: "projects-exact-pricing-for-many-origin-destination-pairs",
          title: 'exact pricing for many origin–destination pairs',
          description: "A faster exact pricing method for column generation when every route can start and end at many different points.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/multi-od-pricing/";
            },},{id: "projects-network-resilience-after-snow-storms",
          title: 'network resilience after snow storms',
          description: "Measuring and forecasting how New York City&#39;s transportation network recovers from winter storms.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/network-resilience/";
            },},{id: "projects-project-networks-with-graph-neural-networks",
          title: 'project networks with graph neural networks',
          description: "Predicting project duration and cost from activity–resource graphs, beyond CPM and PERT.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/project-networks-gnn/";
            },},{id: "projects-q-learning-for-shortest-paths",
          title: 'Q-learning for shortest paths',
          description: "Reinforcement learning on a constrained grid graph, as a bridge between RL and combinatorial optimization.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/qlearning-shortest-path/";
            },},{id: "projects-english-to-french-translation-with-t5",
          title: 'English-to-French translation with T5',
          description: "Fine-tuning T5-small on OPUS Books with mixed-precision training.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/t5-translation/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%72%65%7A%61.%6D%69%72%6A%61%6C%69%6C%69@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/rezamirjaliliphd", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/rezamirjalili", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-5228-061X", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=xKo0UD0AAAAJ", "_blank");
        },
      },];
