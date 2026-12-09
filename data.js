/* data.js */

const portfolioData = {
    profile: {
        name: "Reddy Kiranmayi",
        logoName: "Kiranmayi",
        avatarSeed: "Kiranmayi", // Used for the generated avatar
        roles: [
            "Undergraduate Student",
            "Competitive Programmer"
        ],
        resumeLink: "./resume.pdf",
        profileImg: "./profile.jpg",
        heroImg: "./profile.jpg"
    },
    about: {
        title: "About Me",
        points: [
            "Hi, I'm Kiranmayi, a B.Tech Computer Science Engineering student",
            "College : ACE Engineering College",
            "Aspiring Computer Science enthusiast with a passion for innovation, skilled in coding, web development, and AI-driven solutions.",
            "Driven to create impactful technologies, with hands-on experience in smart projects and competitive coding excellence."
        ]
    },
    skills: [
        { name: "Java",    icon: "devicon-java-plain colored" },
        { name: "HTML5",   icon: "devicon-html5-plain colored" },
        { name: "CSS3",    icon: "devicon-css3-plain colored" },
        { name: "React",   icon: "devicon-react-original colored" },
        { name: "Node.js", icon: "devicon-nodejs-plain colored" },
        { name: "MySQL",   icon: "devicon-mysql-plain colored" },
        { name: "DSA",     icon: "fas fa-sitemap", color: "#a855f7" }
    ],
    codingStats: [
        {
            platform: "LeetCode",
            rating: "1238",
            details: "Solved 200+ problems",
            link: "https://leetcode.com/u/rkiranmayisai/"
        },
        {
            platform: "Codechef",
            rating: "1418",
            details: "2-star coder",
            link: "https://www.codechef.com/users/rkiranmayisai"
        },
        {
            platform: "Geeks For Geeks",
            rating: "2nd Rank",
            details: "Solved 300+ problems",
            link: "https://www.geeksforgeeks.org/profile/rkiranmayi36t?tab=activity"
        }
    ],
    projects: [
        {
            id: "01",
            title: "SegmentsAI — Customer Segmentation (Flagship)",
            result: "Grouped 1,198 demo customers into four segments using RFM and K-Means. The highest-value segment represented 21% of customers and 67% of demo revenue.",
            description: "Grouped 1,198 demo customers into four segments using RFM and K-Means. The highest-value segment represented 21% of customers and 67% of demo revenue. Built with Pandas data cleaning, Elbow & Silhouette validation (k=4), Power BI star-schema exports, and an interactive FastAPI + in-browser dashboard.",
            image: "./customer_segmentation.png",
            tags: ["Python", "RFM & K-Means", "Pandas", "FastAPI", "Power BI"],
            roles: ["all", "data-analyst", "applied-ai"],
            featuredBadge: "Flagship Project",
            liveDemo: "https://rkiranmayisai.github.io/Customer-Segmentation-/",
            link: "https://rkiranmayisai.github.io/Customer-Segmentation-/",
            github: "https://github.com/rkiranmayisai/Customer-Segmentation-"
        },
        {
            id: "02",
            title: "CrimeWatch Telangana — Spatial Hotspot Detection",
            result: "Clustered 1,050 cleaned Hyderabad incident reports into 7 DBSCAN hotspots (9.5% noise) and benchmarked against Gaussian KDE with 69.5% spatial agreement.",
            description: "Clustered 1,050 cleaned Hyderabad incident reports into 7 DBSCAN hotspots (9.5% noise) and benchmarked against Gaussian KDE with 69.5% spatial agreement. Built with SQLite analytics, Haversine DBSCAN & KDE, Leaflet heatmaps, and Power BI exports.",
            image: "./crime_hotspot.png",
            tags: ["Python", "DBSCAN & KDE", "SQLite", "Leaflet", "Flask"],
            roles: ["all", "data-analyst", "applied-ai"],
            featuredBadge: "Data + Spatial ML",
            liveDemo: "https://rkiranmayisai.github.io/detection-of-crime-hotspot-website/",
            link: "https://rkiranmayisai.github.io/detection-of-crime-hotspot-website/",
            github: "https://github.com/rkiranmayisai/detection-of-crime-hotspot-website"
        },
        {
            id: "03",
            title: "Global Sales Performance Dashboard",
            result: "Analyzed 3,600 validated orders ($2.45M revenue, 18.15% margin, +18.76% YoY growth) and flagged -$117.8K profit loss from 26%+ discount bands.",
            description: "Analyzed 3,600 validated orders ($2.45M revenue, 18.15% margin, +18.76% YoY growth) and flagged -$117.8K profit loss from 26%+ discount bands. Built with SQLite star-schema SQL (LAG() MoM/YoY), Power BI DAX, and an interactive web dashboard.",
            image: "./global_sales_dashboard.png",
            tags: ["SQL & SQLite", "Power BI & DAX", "Python", "Executive BI"],
            roles: ["all", "data-analyst"],
            featuredBadge: "BI Analytics",
            liveDemo: "https://rkiranmayisai.github.io/FUTURE_DS_01/",
            link: "https://rkiranmayisai.github.io/FUTURE_DS_01/",
            github: "https://github.com/rkiranmayisai/FUTURE_DS_01"
        },
        {
            id: "04",
            title: "NeuroScan AI — Brain Tumor Classification",
            result: "Achieved 92.50% held-out test accuracy (92.34% macro F1) on an 800-scan synthetic T1 MRI benchmark with real PyTorch conv4 Grad-CAM overlays.",
            description: "Achieved 92.50% held-out test accuracy (92.34% macro F1) on an 800-scan synthetic T1 MRI benchmark with real PyTorch conv4 Grad-CAM overlays and an interactive Flask + in-browser CNN inference workspace.",
            image: "./brain_tumor.png",
            tags: ["PyTorch", "CNN & Grad-CAM", "Flask", "XAI"],
            roles: ["all", "applied-ai"],
            featuredBadge: "Applied AI",
            liveDemo: "https://rkiranmayisai.github.io/Brain-Tumor-Classifications/",
            link: "https://rkiranmayisai.github.io/Brain-Tumor-Classifications/",
            github: "https://github.com/rkiranmayisai/Brain-Tumor-Classifications"
        },
        {
            id: "05",
            title: "PlantAI — Plant Disease Classification",
            result: "Trained a PyTorch CNN across 11 leaf classes and 5 crops (98.48% held-out synthetic benchmark accuracy) with conv4 Grad-CAM and non-leaf rejection checks.",
            description: "Trained a PyTorch CNN across 11 leaf classes and 5 crops (98.48% held-out synthetic benchmark accuracy) with conv4 Grad-CAM lesion attribution, image quality gating, and PDF diagnostic export.",
            image: "./plant_disease.png",
            tags: ["PyTorch", "Grad-CAM", "Computer Vision", "In-Browser CNN"],
            roles: ["all", "applied-ai"],
            liveDemo: "https://rkiranmayisai.github.io/Plant-Disease-classification/",
            link: "https://rkiranmayisai.github.io/Plant-Disease-classification/",
            github: "https://github.com/rkiranmayisai/Plant-Disease-classification"
        },
        {
            id: "06",
            title: "AI Digital Crime Scene Investigator",
            result: "Built an interactive digital forensics prototype for evidence timelines, suspect link graphs, and crime scene reconstruction.",
            description: "Built an interactive digital forensics prototype for automated evidence organization, suspect network graph visualization, and crime scene reconstruction workflows.",
            image: "./ai_crime_investigator.jpg",
            tags: ["AI Platform", "Digital Forensics", "Python", "Visualization"],
            roles: ["all"],
            liveDemo: "https://rkiranmayisai.github.io/AI-Crime-Scene-Investigator/",
            link: "https://rkiranmayisai.github.io/AI-Crime-Scene-Investigator/",
            github: "https://github.com/rkiranmayisai/AI-Crime-Scene-Investigator"
        },
        {
            id: "07",
            title: "Personal Portfolio Website",
            result: "Shipped a responsive portfolio with role-based project filtering, direct Live Demo / GitHub links, and mobile-accessible resume download.",
            description: "Shipped a responsive portfolio with role-based project filtering, direct Live Demo / GitHub links, interactive particle visuals, and mobile-accessible resume viewing and PDF download.",
            image: "./portfolio_website.png",
            tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
            roles: ["all"],
            liveDemo: "https://rkiranmayisai.github.io/portfolio/",
            link: "https://rkiranmayisai.github.io/portfolio/",
            github: "https://github.com/rkiranmayisai/portfolio"
        },
        {
            id: "08",
            title: "Student Marks Data Visualization (Coursework)",
            result: "Visualized multi-subject student performance trends using Matplotlib bar and pie charts across academic cohorts.",
            description: "Visualized multi-subject student performance trends using Matplotlib bar and pie charts across academic cohorts.",
            image: "./student_marks_visualization.png",
            tags: ["Python", "Matplotlib", "Coursework"],
            roles: ["all"],
            liveDemo: null,
            link: null,
            github: "https://github.com/rkiranmayisai/bootcamp_GenAI/blob/main/student%20marks%20project%20.ipynb"
        },
        {
            id: "09",
            title: "Simple Calculator (C Basics)",
            result: "Implemented a modular C console calculator for foundational arithmetic operations and control-flow practice.",
            description: "Implemented a modular C console calculator for foundational arithmetic operations and control-flow practice.",
            image: "./calculator.png",
            tags: ["C Language", "Console App", "Foundations"],
            roles: ["all"],
            liveDemo: null,
            link: null,
            github: "https://github.com/rkiranmayisai/Calculator"
        }
    ],
    education: [
        {
            degree: "B Tech",
            period: "2024 - present",
            institution: "ACE Engineering College, Ghatkesar",
            score: "CGPA: 8.99",
            icon: "fas fa-university"
        },
        {
            degree: "Intermediate",
            period: "2022 - 2024",
            institution: "Narayana Junior College, ECIL",
            score: "Percentage: 96%",
            icon: "fas fa-school"
        },
        {
            degree: "10th Class",
            period: "2021 - 2022",
            institution: "Sri Chaitanya Techno School, ECIL",
            score: "GPA: 10/10",
            icon: "fas fa-graduation-cap"
        }
    ],
    social: {
        github: "https://github.com/rkiranmayisai",
        linkedin: "#",
        twitter: "#",
        instagram: "#",
        email: "r.kiranmayisai@gmail.com"
    },
    certifications: [
        {
            title: "DSA Problem Solving for Interviews using Java",
            issuer: "Scaler Topics",
            date: "2026",
            image: "./scaler_dsa.png",
            link: "https://moonshot.scaler.com/s/sl/rWaoTV4fbm"
        },
        {
            title: "Operating Systems",
            issuer: "NPTEL (SWAYAM)",
            date: "2026",
            image: "./operating_systems.png",
            link: "https://drive.google.com/file/d/1UWCzCBNmt-U9A4hc84gyQxD9WtsySxqY/view?usp=sharing"
        },
        {
            title: "Multimodal Artificial Intelligence & Emerging Innovation",
            issuer: "ACE Engineering College",
            date: "2026",
            image: "./multimodal_ai.png",
            link: "https://drive.google.com/file/d/1ZlC3BVrDFbNLZty0eyStuKtYHHN0R6kz/view?usp=sharing"
        },
        {
            title: "Agent Blazer Champion",
            issuer: "Salesforce",
            date: "2024",
            image: "./agent_blazer.png",
            link: "https://drive.google.com/file/d/1y4nbbVjawVon5OT7Ss3QwTqp4WTQGGvf/view?usp=drive_link"
        },
        {
            title: "Python Programming",
            issuer: "Guvi / Python",
            date: "2024",
            image: "./python_programming.png",
            link: "https://drive.google.com/file/d/1f3flHvMNg13T7aa5dTQzS1foeSYkExEj/view?usp=drive_link"
        },
        {
            title: "Data Analytics Job Simulation",
            issuer: "Deloitte",
            date: "2024",
            image: "./deloitte_data.png",
            link: "https://drive.google.com/file/d/1qWJit9b3IdEBkOxk4wo3KFZtiSDJAw1u/view?usp=drive_link"
        }
    ],
    bootcamp: [
        {
            title: "GenAI Bootcamp Exercises",
            description: "A comprehensive collection of Python programming exercises, list/dictionary manipulations, CRUD operations, and data processing notebooks.",
            image: "./bootcamp_genai_exercises.png",
            link: "https://github.com/rkiranmayisai/bootcamp_GenAI"
        },
        {
            title: "Heart Disease Analysis using Seaborn",
            description: "Analyzed clinical factors associated with heart disease using Python and Seaborn to visualize statistical correlations, distributions, and patterns in medical data.",
            image: "./heart_disease_seaborn.png",
            link: "https://github.com/rkiranmayisai/heart-disease-using-seaborn/blob/main/seaborn_python.ipynb"
        },
        {
            title: "Decision Tree Classification Projects",
            description: "Various Decision Tree classification models analyzing CSV table datasets like play football and weekend decisions using machine learning libraries.",
            image: "./decision_tree_csv.png",
            link: "https://github.com/rkiranmayisai/Decision-Trees-Classification-Projects/blob/main/CSV-Table%20Data%20%281%29.ipynb"
        },
        {
            title: "Regression on Cancer Dataset",
            description: "Applied machine learning regression models on a breast cancer dataset to analyze features and predict numerical target indicators, optimizing model parameters for precision.",
            image: "./cancer_regression.png",
            link: "https://github.com/rkiranmayisai/Regression-on-cancer-dataset/blob/main/cancer%20ml%20algorithms.ipynb"
        },
        {
            title: "Heart Disease Prediction",
            description: "Trained classification algorithms on Cleveland clinic dataset features to identify the likelihood of coronary disease in patients, analyzing model metrics.",
            image: "./heart_disease_prediction.png",
            link: "https://github.com/rkiranmayisai/Heart-disease-prediction/blob/main/project%20heart%20disease.ipynb"
        },
        {
            title: "Decision Tree Classifier - Binary Classification",
            description: "A binary classification project using Decision Trees to classify data samples based on features. Demonstrates dataset training, model splitting, and metric evaluation.",
            image: "./decision_tree_binary.png",
            link: "https://github.com/rkiranmayisai/Decision-Tree-Classifier---Binary-Classification-Problem/blob/main/Untitled4.ipynb"
        },
        {
            title: "Multi-Class Classification Problem",
            description: "Developed and trained classification algorithms to accurately categorize data points into multiple target classes, exploring performance metrics like precision and recall.",
            image: "./multiclass_classification.png",
            link: "https://github.com/rkiranmayisai/Multi-Class-Classification-Problem-Statements/blob/main/Gini-Multi-Class.ipynb"
        },
        {
            title: "Decision Tree - Entropy & Information Gain",
            description: "Implemented a Decision Tree Classifier that utilizes Entropy and Information Gain metrics to determine optimal node splits, maximizing classification accuracy.",
            image: "./decision_tree_entropy.png",
            link: "https://github.com/rkiranmayisai/Decision-Tree-Classifier---Binary-Classification-Problem-Using-Entropy-Criterion-Information-Gain-/blob/main/Decision_Trees_Binary_Entropy-Copy1%20%282%29%20%281%29.ipynb"
        },
        {
            title: "Heart Disease Classification",
            description: "Trained classification algorithms on patient data using scikit-learn models to categorize cardiac health outcomes and output evaluation metrics.",
            image: "./heart_disease_classification.png",
            link: "https://github.com/rkiranmayisai/heart-disease-classification/blob/main/dataset_%281%29.ipynb"
        }
    ],
    websites: [
        {
            title: "AI Digital Crime Scene Investigator (Next-Generation AI Platform)",
            description: "Next-Generation AI Platform for digital forensics, automated evidence collection, suspect link graph analysis, and crime scene pattern recognition.",
            image: "./ai_crime_investigator.jpg",
            link: "https://github.com/rkiranmayisai/AI-Crime-Scene-Investigator",
            github: "https://github.com/rkiranmayisai/AI-Crime-Scene-Investigator"
        },
        {
            title: "Brain Tumor Classifications",
            description: "A web-based classification tool that utilizes deep learning models to identify and classify brain tumor types from MRI scans.",
            image: "./brain_tumor.png",
            link: "https://rkiranmayisai.github.io/Brain-Tumor-Classifications/",
            github: "https://github.com/rkiranmayisai/Brain-Tumor-Classifications"
        },
        {
            title: "Plant Disease Classification",
            description: "An AI-powered website that analyzes plant leaves to diagnose diseases and recommend treatments, promoting agricultural health.",
            image: "./plant_disease.png",
            link: "https://rkiranmayisai.github.io/Plant-Disease-classification/",
            github: "https://github.com/rkiranmayisai/Plant-Disease-classification"
        },
        {
            title: "Skin Cancer Classification Website",
            description: "Developed a medical classification tool designed to assist in the early detection and classification of skin cancer lesions from images.",
            image: "./skin_cancer.png",
            link: "https://github.com/rkiranmayisai/Skin-Cancer-Classification-Website",
            github: "https://github.com/rkiranmayisai/Skin-Cancer-Classification-Website"
        },
        {
            title: "Finance Tracker",
            description: "A secure personal finance tracker app to monitor income, visualize expenses, set budgets, and analyze spending patterns over time.",
            image: "./finance_tracker.png",
            link: "https://rkiranmayisai.github.io/Finance-tracker/",
            github: "https://github.com/rkiranmayisai/Finance-tracker"
        },
        {
            title: "E-Commerce Product Page",
            description: "A responsive, modern e-commerce product page featuring a dynamic gallery, interactive cart addition, and clean visual design.",
            image: "./ecommerce.png",
            link: "https://rkiranmayisai.github.io/E-commerce-product-page/",
            github: "https://github.com/rkiranmayisai/E-commerce-product-page"
        },
        {
            title: "Recipe Finder",
            description: "A handy recipe search application that helps users discover cooking recipes based on ingredients, cuisines, and meal types.",
            image: "./recipe_finder.png",
            link: "https://rkiranmayisai.github.io/Recipe-finder/",
            github: "https://github.com/rkiranmayisai/Recipe-finder"
        },
        {
            title: "Fruit & Vegetable Classification",
            description: "An image recognition application designed to accurately identify and classify various types of fruits and vegetables.",
            image: "./fruit_vegetable.png",
            link: "https://rkiranmayisai.github.io/Fruit-Vegetable-Classification/",
            github: "https://github.com/rkiranmayisai/Fruit-Vegetable-Classification"
        },
        {
            title: "Weather Prediction Website",
            description: "A clean weather forecasting website providing real-time weather details and multi-day predictions based on location searches.",
            image: "./weather_prediction.png",
            link: "https://rkiranmayisai.github.io/Weather-predictio/",
            github: "https://github.com/rkiranmayisai/Weather-predictio"
        }
    ],
    contact: {
        phone: "+91 8985488589",
        address: "Hyderabad, Telangana"
    },
    tracking: {
        enabled: true,
        services: {
            ipApi: "https://ipapi.co/json/"
        }
    }
};

// Export for logic use
window.portfolioData = portfolioData;
