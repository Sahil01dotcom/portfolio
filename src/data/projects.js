const gh="https://github.com/Sahil01dotcom/";
export const filters=["All Projects","Data Analytics","Data Engineering","Machine Learning","Full Stack Development"];
// repo/demo: "" shows a "not yet published" note. image: e.g. "/shots/name.png"
export const projects=[
{title:"UrbanCart Analytics: e-commerce sales dashboard",cats:["Data Analytics","Data Engineering"],repo:gh+"urbancart-analytics",
 summary:"MySQL to Power BI pipeline over 100K+ transactions, covering revenue, customers, regions and products.",
 points:["Wrote SQL to extract, clean and aggregate data, delivered through DirectQuery.","Cut stakeholder time-to-insight from 2 hours to under 5 minutes."],tech:["Power BI","SQL","MySQL","Excel"]},
{title:"Customer feedback triage pipeline",cats:["Data Engineering","Machine Learning"],repo:gh+"customer-feedback-triage",
 summary:"Automated Python pipeline that uses an LLM to summarize, classify and prioritize customer reviews.",
 points:["Pulls reviews from a REST API and stores results in MongoDB.","Sends high-priority reviews to Slack; runs daily on GitHub Actions.","Idempotent upserts stop re-runs duplicating data."],tech:["Python","LLM","MongoDB","GitHub Actions"]},
{title:"E-commerce data engineering",cats:["Data Engineering"],repo:"",
 summary:"End-to-end ETL into a PostgreSQL sales data warehouse with dimensional modelling.",
 points:["Designed fact and dimension tables.","Processed customer, product, order and payment data.","Implemented validation and transformation."],tech:["Python","PostgreSQL","SQL","ETL"]},
{title:"Customer churn prediction",cats:["Machine Learning","Data Analytics"],repo:gh+"customer-churn-prediction",
 summary:"Logistic regression model that flags telecom customers at risk of leaving, to support retention decisions.",
 points:["Engineered features and handled class imbalance with SMOTE.","Reached 84% accuracy; presented findings to a faculty panel."],tech:["Python","Pandas","Scikit-learn","Seaborn"]},
{title:"AI-powered job preparation platform",cats:["Full Stack Development","Machine Learning"],repo:gh+"genai-job-prep",
 summary:"Generative AI web app that compares a candidate with a job description and helps them prepare.",
 points:["Resume processing and job description analysis.","Interview questions, skill gaps and ATS-friendly resume suggestions.","Secure authentication with JWT."],tech:["React.js","Node.js","Express.js","MongoDB","Gemini AI","JWT"]},
{title:"COVID-19 data analysis",cats:["Data Analytics"],repo:gh+"covid19-data-analysis",
 summary:"Cleaned and analyzed multi-source COVID-19 data across 50+ countries.",
 points:["Studied infection, recovery and mortality trends.","Built charts and a dashboard with maps and time series."],tech:["Python","Pandas","Matplotlib","Tableau"]},
{title:"Project management platform",cats:["Full Stack Development"],repo:"",
 summary:"Full-stack app for organizing tasks, managing projects and improving team productivity.",
 points:["Task and project organization in one place."],tech:["React.js","Node.js","Express.js","PostgreSQL"]}];
