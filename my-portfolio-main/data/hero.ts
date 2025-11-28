// data/hero.ts

import { PersonalInfo,SocialLink } from "@/lib/types";

export const heroData: PersonalInfo = {
  name: "Narottham K",
  resume: "/Narottham K_ Resume.pdf", // path to resume in public folder
  profileImage: "/profile.webp", // path to image in public folder
  setupImage: "/setup.webp", // path to setup image
  moreInfo: `
Hi, I'm Narottham, a **Defensive Cybersecurity Analyst** driven to keep systems secure and operations smooth.

My journey started not just with code, but with a fascination for digital defense. I applied my computer science background to real-world security through hands-on labs and freelance consulting, helping small businesses close crucial security gaps.

Today, I specialize in the **Security Operations Center (SOC)**. My work revolves around tuning SIEM platforms like **Splunk and ELK**, actively hunting for threats with tools like **Zeek and Suricata**, and building **Python automation** to speed up incident response. I take pride in cutting false positives and reducing detection time—because in security, every second counts.

I’m seeking a proactive team where I can continue to build and test robust defensive architectures that keep pace with tomorrow's threats.
  `.trim(),
  email:"narotthamk@gmail.com",
  workingHours:"9:00 AM - 6:00 PM",
  address:"USA"
};



