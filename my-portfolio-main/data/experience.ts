// data/experience.ts

import { WorkExperience, Skill, Certificate } from "@/lib/types";

export const data: {
  workExperience: WorkExperience[];
  skills: Skill[];
  certificates: Certificate[];
} = {
    workExperience: [
      {
        companyName: "XsignON (Client: Citi Bank)",
        companyLogo: "/XsignON.png",
        position: "Security Engineer (Cloud Security Team)",
        startDate: "2024-12",
        endDate: "Present",
        jobDescription: `
       Monitor and analyze 50+ security alerts daily in **Splunk and ELK**, validating critical incidents and reducing response times by **20%**.
Fine-tune SIEM correlation rules to cut false positives by **12%**, improving alert accuracy and prioritization.
Analyze network anomalies with **Zeek and Suricata**, confirming detections through controlled attack simulations.
Build automation scripts in **Python/Bash** to enrich logs and parse alerts, boosting visibility and saving hours of analyst time.`,
      },
      {
        companyName: "Freelancing",
        companyLogo: "/freelance.png",
        position: "Security Analyst",
        startDate: "2023-01",
        endDate: "present",
        jobDescription: `
        Performed security reviews for small businesses, identifying weaknesses in access controls, logging gaps, and misconfigured firewalls.
Advised clients on practical hardening measures and incident response process improvements tailored to their environments.
Conducted tabletop exercises to train teams in detecting and responding to threats such as phishing and ransomware.`,
      },
      {
        companyName: "Vellore Institute of Technology (VIT)",
        companyLogo: "/vit_logo.png",
        position: "Teaching Assistant",
        startDate: "2022-06",
        endDate: "2023-03",
        jobDescription: `Mentored 200+ students on **Linux administration, network hardening, and firewall setup**.
Resolved lab issues in real-time, ensuring successful completion of security and networking exercises.
Contributed to the Cybersecurity Awareness Initiative, leading campus sessions on phishing and social engineering.`,
      },
    ],


  

    skills: [
      // Core Security Monitoring & Detection
      { 
        name: "Splunk (SIEM)", 
        image: "/splunk.webp", // REMINDER: Add logo to /public
        url: "https://www.splunk.com/", 
      },
      { 
        name: "ELK Stack (SIEM)", 
        image: "/elk.webp", // REMINDER: Add logo to /public
        url: "https://www.elastic.co/elastic-stack", 
      },
      { 
        name: "Zeek (IDS)", 
        image: "/zeek.webp", // REMINDER: Add logo to /public
        url: "https://zeek.org/", 
      },
      { 
        name: "Suricata (IDS)", 
        image: "/suricata.webp", // REMINDER: Add logo to /public
        url: "https://suricata-ids.org/", 
      },
      
      // Frameworks & Cloud
      { 
        name: "MITRE ATT&CK", 
        image: "/mitre.webp", // REMINDER: Add logo to /public
        url: "https://attack.mitre.org/", 
      },
      { 
        name: "Cloud Security (AWS/Azure)", 
        image: "/cloud_security.webp", // REMINDER: Add logo to /public
        url: "https://www.aws.amazon.com/security/", 
      },
      { 
        name: "NIST CSF", 
        image: "/nist.webp", // REMINDER: Add logo to /public
        url: "https://www.nist.gov/cyberframework", 
      },
      
      // Foundational & Automation
      { 
        name: "Python", 
        image: "/Python.jpeg", 
        url: "https://www.python.org/", 
      },
      { 
        name: "Linux Administration", 
        image: "/linux.webp", // REMINDER: Add logo to /public
        url: "https://www.linux.org/", 
      },
      { 
        name: "Bash Scripting", 
        image: "/bash.png", // REMINDER: Add logo to /public
        url: "https://www.gnu.org/software/bash/", 
      },
    ],
    

    certificates: [
      // 1. Core Security Certification (Highest value)
      {
        title: "CompTIA Security+",
        image: "/certificates/security_plus.png", // REMINDER: Add your Sec+ image to /public/certificates
        url: "[YOUR-VERIFICATION-LINK-HERE]", // **Replace** with your actual verification link
      },
      // 2. Foundational Cloud Certification
      {
        title: "AWS Certified Cloud Practitioner (CCP)",
        image: "/certificates/aws_ccp.png", // REMINDER: Add your AWS CCP image to /public/certificates
        url: "[YOUR-VERIFICATION-LINK-HERE]", // **Replace** with your actual verification link
      },
      // 3. General Security Foundation
      {
        title: "Google Cybersecurity Professional Certificate",
        image: "/certificates/google_cyber.png", // REMINDER: Add your Google Cyber image to /public/certificates
        url: "[YOUR-VERIFICATION-LINK-HERE]", // **Replace** with your actual verification link
      },
      // 4. Practical Hands-on Experience
      {
        title: "TryHackMe Defensive Path / Blue Team Labs",
        image: "/certificates/tryhackme.png", // REMINDER: Add a suitable image to /public/certificates
        url: "[YOUR-PROFILE-LINK-HERE]", // **Replace** with your profile link
      },
    ],
};
