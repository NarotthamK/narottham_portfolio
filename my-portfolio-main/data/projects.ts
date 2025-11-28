import { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    title: "SOC Automation & Threat Detection Lab",
    description: "Developed a comprehensive Blue Team lab environment to practice detection engineering. Integrated open-source SIEM solutions (e.g., ELK Stack) with IDS/IPS tools like **Zeek and Suricata**. Used Python scripts to automate log enrichment and build custom correlation rules, significantly reducing manual effort during incident response simulation.",
    // Replace with your GitHub repository link for this project
    gitUrl: "[YOUR-GITHUB-LINK-FOR-SOC-PROJECT]", 
    // You must create an image for this project and save it to the public folder
    images: ["/project_soc.webp"], 
    techStack: ["ELK Stack", "Zeek", "Suricata", "Python", "Linux", "Detection Engineering"],
    priority: 1, // High priority, shows core skills
  },
  {
    title: "Cloud Security Hardening & Monitoring Project (AWS)",
    description: "Configured AWS services (IAM, CloudTrail, GuardDuty) to enforce the principle of least privilege and ensure comprehensive cloud activity monitoring. Integrated cloud logs into **Splunk dashboards** and built custom alerts to rapidly flag misconfigurations and exposure risks, demonstrating expertise in foundational cloud security defense.",
    // Replace with your GitHub repository link for this project
    gitUrl: "[YOUR-GITHUB-LINK-FOR-CLOUD-PROJECT]", 
    // You must create an image for this project and save it to the public folder
    images: ["/project_aws_security.webp"], 
    techStack: ["AWS (IAM, GuardDuty, CloudTrail)", "Splunk", "Cloud Security", "NIST CSF"],
    priority: 2, // Second priority, shows cloud skills
  },
];
 

