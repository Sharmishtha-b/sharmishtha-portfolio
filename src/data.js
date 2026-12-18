// All the words on the site live here. Edit this file to change the content.
// Keep dates and numbers the same as the resume and the project reports.

export const links = {
  email: "sharmishthabhar@gmail.com",
  linkedin: "https://linkedin.com/in/sharmishtha-bharti",
  github: "https://github.com/Sharmishtha-b",
  resume: "/resume.pdf",
};

// EXPERIENCE. All of this was team work, and past colleagues may read it.
// Say "part of the team" or "helped", and leave out anything that could identify a client.
export const pwcIntro = "I was part of client project teams, mostly on the data engineering side. What interested me most was the business side: working out what a client was trying to decide before building anything.";
export const pwc = [
  { title: "Legacy platform to Snowflake", text: "Part of the team that moved a client from a legacy platform to Snowflake, from kickoff to handover. Worked on data modelling and transformation in dbt, with AWS Glue bringing the data in." },
  { title: "Teradata to Databricks", text: "Joined the migration team during system integration testing. Helped convert DataStage jobs into SQL on Databricks, and checked that they ran correctly." },
  { title: "Informatica IICS pipelines", text: "Helped build and test pipelines for a source system migration, and worked with the team and the client to find the cause of data issues." },
  { title: "Power BI reporting", text: "Helped build automated dashboards using SQL, and checked the numbers against existing reports before go-live." },
  { title: "Forecasting, during the internship", text: "Worked with a project team comparing statistical and machine learning models to support a client’s inventory planning." },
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
  { id: "dewpe", name: "Dewpe", text: "Finds cheaper skincare with similar ingredients across 15,873 products, and sums up 1.09 million reviews by skin type.", href: "https://sharmishtha-b.github.io/dewpe/", code: "https://github.com/Sharmishtha-b/dewpe", image: "/projects/dewpe.webp", size: [1400, 1120], alt: "A moisturiser’s page in Dewpe, with its price, size and rating, and a tab listing eight cheaper products" },
  { id: "pixel-garden", name: "Pixel Garden", text: "A habit tracker where every habit is a pixel-art garden. Keep it up and the plants grow; skip days and weeds come back.", href: "https://sharmishtha-b.github.io/pixel-garden/", code: "https://github.com/Sharmishtha-b/pixel-garden", image: "/projects/pixel-garden.png", size: [900, 828], alt: "A pixel-art garden bed in winter, full of sunflowers, daisies and lilies, with a snowman and a cat on the fence" },
  { id: "nearly", name: "Nearly", text: "A Chrome extension that reads a job post and estimates how long each missing skill would take you to learn.", href: "https://sharmishtha-b.github.io/nearly/", code: "https://github.com/Sharmishtha-b/nearly", image: "/projects/nearly.webp", size: [1400, 1188], alt: "A job post with its skills highlighted, next to a panel showing how long each missing skill would take" },
  { id: "sorted", name: "Sorted", text: "A small daily game. Put five things in the right order in three tries.", href: "https://sharmishtha-b.github.io/sorted/", code: "https://github.com/Sharmishtha-b/sorted", image: "/projects/sorted.webp", size: [920, 1760], alt: "Five planets ranked by size, three marked right and two marked wrong" },
  { id: "low-tide", name: "Low Tide", text: "A 3D globe that shows how the world’s coasts have changed since 1985.", href: "https://sharmishtha-b.github.io/low-tide/", code: "https://github.com/Sharmishtha-b/low-tide", image: "/projects/low-tide.webp", size: [1800, 685], alt: "The same reef twice: bright coral on the left, bleached white coral on the right" },
];
export const unfinished = [];

// UNDERGRADUATE WORK: only the ones that hold up. Results are from the report and the notebooks.
const repo = (name) => `https://github.com/Sharmishtha-b/${name}`;
export const undergrad = [
  { name: "Spotting Parkinson’s from a drawn spiral", data: "Final-year project, team of two", text: "People with Parkinson’s often draw a shakier spiral. Our model caught 96% of patients, but it also flagged about half of the healthy people. A useful first look, not a diagnosis.", code: "" },
  { name: "Predicting which customers leave", data: "7,043 customers", text: "Compared five models on telecom data. Logistic regression did best, at 80% accuracy.", code: repo("Customer-Churn-Prediction---Project") },
  { name: "Reading handwritten letters", data: "372,450 images", text: "A neural network that gets 98% of letters right on images it hadn’t seen.", code: repo("Handwritten-Character-Recognition") },
];
export const firstBuild = { text: "It started in high school, when I built a library system in Django with two others.", code: repo("swiftlib-django") };

export const skills = [
  ["Data", "Snowflake, dbt, Databricks, AWS Glue, Informatica IICS"],
  ["AI", "Claude Code, Codex, Hugging Face models, model evaluation"],
  ["Programming", "Python, SQL, JavaScript, R"],
  ["Dashboards and cloud", "Power BI, Tableau, AWS, Azure"],
];

export const education = [
  { name: "National University of Singapore", what: "MSc Business Analytics", dates: "Aug 2026 to Sep 2027" },
  { name: "SRM Institute of Science & Technology, Chennai", what: "B.Tech, Computer Science with Business Systems. CGPA 9.58 out of 10, with an academic scholarship in 2020–21.", dates: "Aug 2020 to May 2024" },
];

export const extras = [
  ["Certifications", "Azure AZ\u2060-\u2060900, AI\u2060-\u2060900 and DP\u2060-\u2060900. AWS Machine Learning."],
  ["Programs", "McKinsey Forward. Amazon ML Summer School 2023."],
  ["In college", "Head of Logistics for SRM’s IEEE student chapter, where I also hosted events. On the committee for Aaruush, the college tech fest. Member of Women in Engineering."],
  ["Speaks", "English and Hindi."],
  ["Outside work", "Dance, basketball, cooking, and a lot of films and shows."],
];
