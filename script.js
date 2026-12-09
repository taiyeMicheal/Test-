const projects = [
 {title:"Marketing Campaign Performance Dashboard",tool:"Microsoft Excel · Marketing Analytics",overview:"Developed an interactive marketing analytics dashboard to monitor campaign performance across multiple marketing channels.",activities:["Analyzed revenue, conversions, and marketing spend.","Created interactive KPI summaries.","Implemented slicers to filter by marketing channel, year, and date.","Visualized campaign performance and trends."],learning:"Practical experience in marketing data analysis, KPI monitoring, data aggregation, and interactive dashboard development.",value:"Helps marketing teams monitor campaign results, compare channel performance, and identify areas for further investigation."},
 {title:"E-Commerce Sales Performance Dashboard",tool:"Microsoft Excel · Sales Analytics",overview:"Designed an interactive dashboard to evaluate e-commerce sales performance, monitor revenue and profitability, and compare product categories and regional performance.",activities:["Analyzed total revenue and profit.","Compared sales performance across product categories.","Evaluated regional sales performance.","Used interactive filters to explore sales trends over time."],learning:"Developed an understanding of sales performance analysis and the importance of evaluating profitability alongside revenue.",value:"Supports business performance monitoring and helps decision-makers identify product and regional opportunities."},
 {title:"Student Academic Performance Tracker",tool:"Microsoft Excel · Educational Data Analytics",overview:"Built an academic performance dashboard to monitor student performance, attendance, GPA, and departmental statistics.",activities:["Analyzed student GPA and attendance records.","Compared academic performance across departments.","Visualized student distribution and performance metrics.","Explored the relationship between attendance and academic performance."],learning:"Improved the ability to analyze educational datasets, identify patterns, and communicate relationships between academic and behavioral indicators.",value:"Provides an analytical view of student performance to support academic monitoring and identify areas for further investigation."},
 {title:"Employee HR Analytics Dashboard",tool:"Microsoft Power BI · Human Resources Analytics",overview:"Developed an interactive HR analytics dashboard to explore workforce information, salary distribution, employee performance, and satisfaction across departments.",activities:["Analyzed annual salary distribution by department.","Evaluated employee performance ratings.","Explored salary trends over time.","Compared employee satisfaction across workforce groups.","Developed data models and interactive visualizations."],learning:"Practical experience in Power BI data modeling, workforce analytics, and exploring relationships between compensation, performance, and satisfaction.",value:"Helps HR teams explore workforce patterns and understand how compensation, performance, and satisfaction vary across groups."},
 {title:"Social Media Performance Dashboard",tool:"Microsoft Power BI · Social Media Analytics",overview:"Created an interactive social media analytics dashboard to evaluate audience reach, engagement, and content performance across TikTok and Instagram.",activities:["Tracked reach, likes, and engagement metrics.","Compared performance across platforms.","Analyzed content effectiveness by format, including videos, reels, and carousels.","Created visualizations to compare audience engagement and content performance."],learning:"Developed skills in social media performance analysis, engagement measurement, and identifying content formats that contribute to audience reach and interaction.",value:"Helps content creators and marketing teams evaluate content performance and make informed content strategy decisions."},
 {title:"Global Sales and Salesperson Performance Dashboard",tool:"Tableau · Business and Sales Analytics",overview:"Designed a business intelligence dashboard to monitor global sales performance, shipment activities, international market performance, and individual salesperson contributions.",activities:["Analyzed total revenue and shipment volumes.","Evaluated international market performance.","Created a Top 10 salesperson ranking.","Used Tableau dashboard containers to organize visualizations into a reporting interface."],learning:"Improved Tableau visualization and dashboard design skills while learning how ranking and comparative analysis can support sales performance evaluation.",value:"Supports sales performance monitoring and helps decision-makers compare market contributions and salesperson performance."},
 {title:"Personal Finance Overview Dashboard",tool:"Tableau · Financial Data Analytics",overview:"Developed a personal finance dashboard to monitor income, expenses, spending categories, and transaction patterns.",activities:["Analyzed income sources and expenses.","Categorized spending patterns.","Compared transactions across payment methods.","Created visual summaries to monitor overall financial activity."],learning:"Practical experience in financial data categorization, expense tracking, and financial performance visualization.",value:"Makes personal financial activity easier to understand and supports more informed budgeting and spending decisions."}
];

const dialog = document.getElementById("projectDialog");
const closeDialog = () => dialog.close();
document.querySelectorAll(".case-link").forEach(button => {
  button.addEventListener("click", () => {
    const p = projects[Number(button.dataset.project)];
    document.getElementById("dialogTitle").textContent = p.title;
    document.getElementById("dialogTool").textContent = p.tool;
    document.getElementById("dialogEyebrow").textContent = "PROJECT CASE STUDY / " + String(Number(button.dataset.project)+1).padStart(2,"0");
    const body = document.getElementById("dialogBody");
    body.replaceChildren();
    const section = (heading, content) => {
      const wrap = document.createElement("section"); wrap.className = "dialog-section";
      const h = document.createElement("h3"); h.textContent = heading; wrap.appendChild(h);
      if (Array.isArray(content)) {
        const ul = document.createElement("ul");
        content.forEach(item => { const li = document.createElement("li"); li.textContent = item; ul.appendChild(li); });
        wrap.appendChild(ul);
      } else { const para = document.createElement("p"); para.textContent = content; wrap.appendChild(para); }
      body.appendChild(wrap);
    };
    section("Project overview", p.overview);
    section("Key activities", p.activities);
    section("Learning outcomes", p.learning);
    section("Potential business value", p.value);
    dialog.showModal();
  });
});
document.querySelector(".dialog-close").addEventListener("click", closeDialog);
dialog.addEventListener("click", e => { if (e.target === dialog) closeDialog(); });

const filters = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".project-card");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("selected"));
  btn.classList.add("selected");
  const filter = btn.dataset.filter;
  let visible = 0;
  cards.forEach(card => {
    const show = filter === "all" || card.dataset.tool === filter;
    card.hidden = !show;
    if (show) visible++;
  });
  document.querySelector(".project-count").textContent = `Showing ${visible} project${visible === 1 ? "" : "s"}`;
}));

const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open"); toggle.setAttribute("aria-expanded","false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const sections = [...document.querySelectorAll("main section[id]")];
const navItems = document.querySelectorAll(".nav-links a");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, {rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(section => observer.observe(section));
}
