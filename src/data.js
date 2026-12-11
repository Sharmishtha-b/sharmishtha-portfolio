// All the words on the site live here. Edit this file to change the content.
// Keep dates and numbers the same as the résumé and the project reports.

export const links = {
  email: "sharmishthabhar@gmail.com",
  linkedin: "https://linkedin.com/in/sharmishtha-bharti",
  github: "https://github.com/Sharmishtha-b",
  resume: "/resume.pdf",
};

// EXPERIENCE. One or two sentences each.
export const pwc = [
  { title: "Worked directly with clients", text: "Turned unclear business problems into scoped analytics projects, and presented the findings to senior stakeholders.", tools: "Scoping, presentations, delivery" },
  { title: "Moved a client off a 30-year-old platform", text: "Modelled and rebuilt their data on Snowflake, from kickoff to handover.", tools: "Snowflake, dbt, AWS Glue" },
  { title: "Replaced manual reports with dashboards", text: "Built automated Power BI dashboards, and checked that the numbers matched before go-live.", tools: "Power BI, SQL" },
  { title: "Moved old Teradata jobs to Databricks", text: "Converted DataStage and JCL jobs into SQL, then tested and fixed them until they ran correctly.", tools: "Databricks, SQL" },
  { title: "Tracked down wrong numbers", text: "Traced data mismatches through the pipelines with clients, and fixed the cause.", tools: "Informatica IICS, SQL" },
  { title: "Found the forecast that worked best", text: "Compared four models on stock for a major homebuilder. The statistical ones beat machine learning, and guided what to order.", tools: "Internship. ARIMA, Holt-Winters, Random Forest, XGBoost" },
];

// MAIN PROJECTS: the big ones. The section stays hidden while this list is empty.
// Copy this, fill it in, and it appears right after PwC:
//   {
//     id: "short-name",
//     name: "Project name",
//     line: "One sentence: what it does and who it is for.",
//     built: "Python, LangGraph, PostgreSQL",
//     colour: "#d9d2ff",                       // the background of its section
//     href: "https://…",                        // where it runs, or "" if it isn't online
//     code: "https://github.com/…",
//     image: "/projects/short-name.webp", size: [1600, 1000], alt: "What the picture shows",
//     notes: [["The problem", "…"], ["How it works", "…"], ["How well it works", "…"]],
//   },
export const mainProjects = [];

// SIDE PROJECTS. Add the next game here: copy a block and change the words.
export const side = [
  { id: "nearly", name: "Nearly", text: "A Chrome extension that reads a job post and estimates how long each missing skill would take you to learn.", href: "https://sharmishtha-b.github.io/nearly/", code: "https://github.com/Sharmishtha-b/nearly", image: "/projects/nearly.webp", size: [1400, 1188], alt: "A job post with its skills highlighted, next to a panel showing how long each missing skill would take" },
  { id: "sorted", name: "Sorted", text: "A small daily game. Put five things in the right order in three tries.", href: "https://sharmishtha-b.github.io/sorted/", code: "https://github.com/Sharmishtha-b/sorted", image: "/projects/sorted.webp", size: [920, 1760], alt: "Five planets ranked by size, three marked right and two marked wrong" },
  { id: "low-tide", name: "Low Tide", text: "A 3D globe that shows how the world’s coasts have changed since 1985.", href: "https://sharmishtha-b.github.io/low-tide/", code: "https://github.com/Sharmishtha-b/low-tide", image: "/projects/low-tide.webp", size: [1800, 685], alt: "The same reef twice: bright coral on the left, bleached white coral on the right" },
];
export const unfinished = [
  { name: "Dewpe", text: "Finds cheaper skincare with similar ingredients across 15,900 products, and sums up 1.09 million reviews by skin type." },
  { name: "Pixel Garden", text: "A habit tracker where every habit you keep grows a flower." },
];

// UNDERGRADUATE WORK: only the ones that hold up. Results are from the report and the notebooks.
const repo = (name) => `https://github.com/Sharmishtha-b/${name}`;
export const undergrad = [
  { name: "Spotting Parkinson’s from a drawn spiral", data: "Final-year project, team of two", text: "People with Parkinson’s often draw a shakier spiral. We trained two models to spot it, and a random forest beat a neural network, 85% to 80%.", code: "" },
  { name: "Predicting which customers leave", data: "7,043 customers", text: "Compared five models on telecom data. Logistic regression did best, at 80% accuracy.", code: repo("Customer-Churn-Prediction---Project") },
  { name: "Reading handwritten letters", data: "372,450 images", text: "A neural network that gets 98% of letters right on images it hadn’t seen.", code: repo("Handwritten-Character-Recognition") },
];
export const firstBuild = { text: "It started in high school, when I built a library system in Django with two others.", code: repo("swiftlib-django") };

export const skills = [
  ["Working with people", "Scoping, stakeholder presentations, client delivery, mentoring"],
  ["Analysis and AI", "SQL, Python, R, forecasting, machine learning"],
  ["Data platforms", "Snowflake, dbt, Databricks, AWS Glue, Informatica IICS, Teradata, Azure, PostgreSQL"],
  ["Showing it to people", "Power BI, Tableau, JavaScript, Three.js"],
];

export const education = [
  { name: "National University of Singapore", what: "MSc Business Analytics", dates: "Aug 2026 to Sep 2027" },
  { name: "SRM Institute of Science & Technology, Chennai", what: "B.Tech, Computer Science with Business Systems. CGPA 9.58 out of 10, with an academic scholarship in 2020–21.", dates: "Aug 2020 to May 2024" },
];

export const extras = [
  ["Certificates", "Azure AZ\u2060-\u2060900, AI\u2060-\u2060900 and DP\u2060-\u2060900. AWS Machine Learning. McKinsey Forward."],
  ["Programmes", "Selected for Amazon ML Summer School 2023."],
  ["Leadership", "Head of Logistics, IEEE SRM Student Chapter. Member of Women in Engineering."],
  ["Languages", "English and Hindi."],
  ["Outside work", "Dance, basketball, cooking, and a lot of films and shows."],
];
