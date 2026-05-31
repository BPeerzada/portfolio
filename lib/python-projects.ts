export interface PythonProject {
    title: string;
    description: string;
    colabLink: string;
    tags: string[];
    date: string;
}

export const pythonProjects: PythonProject[] = [
    {
        title: "Supervised Learning: Housing Price Prediction",
        description: "Developed a multi-variable regression model to predict housing prices. Handled missing data, engineered features like price-per-sqft, and evaluated model performance using MSE and R² metrics.",
        colabLink: "https://colab.research.google.com/drive/1example1",
        tags: ["Machine Learning", "Regression", "Scikit-Learn", "Pandas"],
        date: "2026-01-20",
    },
    {
        title: "Unsupervised Clustering: Customer Segmentation",
        description: "Analyzed retail transaction history to cluster customers based on RFM (Recency, Frequency, Monetary) value. Determined optimal clusters using the Elbow Method and Silhouette Analysis.",
        colabLink: "https://colab.research.google.com/drive/1example2",
        tags: ["Machine Learning", "Clustering", "K-Means", "RFM", "Seaborn"],
        date: "2026-01-10",
    },
    {
        title: "Natural Language Processing: Movie Review Sentiment Analysis",
        description: "Scraped IMDb movie reviews and performed text pre-processing (stop-word removal, tokenization, lemmatization). Classified review sentiment using NLTK and constructed a confusion matrix to assess accuracy.",
        colabLink: "https://colab.research.google.com/drive/1example3",
        tags: ["NLP", "NLTK", "Text Processing", "Pandas", "Matplotlib"],
        date: "2025-12-15",
    }
];
