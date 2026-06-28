// src/pages/LivePreview.jsx

import React, { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import html2pdf from "html2pdf.js"; 
import { Link } from "react-router-dom";

// --- 1. Imports for Components and Styles ---
import FormBuilder from '../components/FormBuilder'; 

// Template 1 Imports
import Template1 from "./Template1"; 
import './template1.css'; 

// Template 2 Imports
import Template2 from "./Template2"; 
import './template2.css'; 

import Template3 from "./Template3"; 
import './template3.css';

import Template4 from "./Template4"; 
import './template4.css';

import Template5 from "./Template5"; 
import './template5.css';

import Template6 from "./Template6"; 
import './template6.css';

import Template7 from "./Template7"; 
import './template7.css';

import Template8 from "./Template8"; 
import './template8.css';

import Template9 from "./Template9"; 
import './template9.css';

import Template10 from "./Template10"; 
import './template10.css';

import Template11 from "./Template11"; 
import './template11.css';

import Template12 from "./Template12"; 
import './template12.css';

// Global Editor Styles
import "./preview.css"; 


// --- 2. TEMPLATE-SPECIFIC DEFAULT DATA ---
// We use separate objects to ensure the correct default content loads for each template.

const TEMPLATE_1_DATA = {
  // Template 1 Defaults (JHONY KILLER)
  name: "JHONY KILLER", 
  email: "yourname@email.com",
  phone: "+123 890 123 456",
  profile: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
  education: `2006 - 2009\nLorem ipsum is simply dumm text lorom sed do eiusmod tempor incides lorom printing industry.\n\n2009 - 2012\nLorem ipsum dolor sit eiusmod, consectetur lorom adipiscing elit, tempor incides lorom magna aliqua.`,
  experience: `2015 - 2018: LOREM IPSUM DOLOR SIT AMET\nLorem ipsum consectetur lorom adipiscing elit, sed do eiusmod tempor incides idunt et magna aliqua.\n\n2018 - 2020: LOREM IPSUM DOLOR SIT AMET\nLorem ipsum dolor sit amet, consectetur adipiscing elit, eiusmod tempor incides.`,
  skills: "ILLUSTRATOR, PHOTOSHOP, INDESIGN, COREL DRAW",
  languages: "ENGLISH, GERMAN, SPANISH",
  hobbies: "Travel, Photography, Music, Fitness",
  
  // Future fields (empty for Template 1)
  references: '',
  portfolio_url: '',
  social_links: '',
};

const TEMPLATE_2_DATA = {
  // Template 2 Defaults (CHRISTINA ZAC)
  name: "CHRISTINA ZAC",
  email: "Christina.zac@rhyta.com",
  phone: "509-699-8000",
  profile: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.`,
  education: `2006 - Now: SALES FORCE TEAM LEADER\nLorem ipsum consectetur lorom adipiscing elit, sed do eiusmod tempor incides lorom printing industry.\n\n2009 - 2012: SALES MANAGER\nLorem ipsum dolor sit eiusmod, consectetur lorom adipiscing elit.`,
  experience: `2015 - 2018: SALES FORCE TEAM LEADER\nLorem ipsum consectetur lorom adipiscing elit, sed do eiusmod tempor incides idunt et magna aliqua.\n\n2018 - 2020: SALES MANAGER\nLorem ipsum dolor sit amet, consectetur adipiscing elit, eiusmod tempor incides.`,
  skills: "ILLUSTRATOR, PHOTOSHOP, AFTER EFFECTS, LIGHTROOM",
  languages: '',
  hobbies: '',
  // Template 2 Specific
  social_links: "Facebook: Alice Cooper\nInstagram: Alice Cooper\nWebsite: Alice Cooper",
  portfolio_url: "https://www.yourportfolio.com",
  references: '', 
};

// src/pages/LivePreview.jsx (Add this new object)

const TEMPLATE_3_DATA = {
  // Template 3 Defaults (RICHARD SWART)
  name: "RICHARD SWART",
  email: "hello@reallygreatsite.com",
  phone: "+123-456-7890",
  profile: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.`,
  
  // Education is multi-line with specific structure per entry
  education: `2029 - 2030\nWARDIEIRE UNIVERSITY\nMaster of Business Management\n\n2025 - 2029\nWARDIEIRE UNIVERSITY\nBachelor of Business\nGPA: 3.8 / 4.0`,
  
  // Experience is multi-line with bullet points
  experience: `Borcelle Studio / Marketing Manager & Specialist / 2030 - PRESENT
• Develop and execute comprehensive marketing strategies and campaigns that align with the company's goals and objectives.
• Lead, mentor, and manage a high-performing marketing team, fostering a collaborative and results-driven work environment.
• Monitor brand consistency across marketing channels and materials.

Fauget Studio / Marketing Manager & Specialist / 2025 - 2029
• Create and manage the marketing budget, ensuring efficient allocation of resources and optimizing ROI.
• Oversee market research to identify emerging trends, customer needs, and competitor strategies.
• Monitor brand consistency across marketing channels and materials.

Studio Shodwe / Marketing Manager & Specialist / 2024 - 2025
• Develop and maintain strong relationships with partners, agencies, and vendors to support marketing initiatives.
• Monitor and maintain brand consistency across all marketing channels and materials.`,
  
  // Skills as bullet points/list items
  skills: "Project Management, Public Relations, Teamwork, Time Management, Leadership, Effective Communication, Critical Thinking",
  
  // Languages with proficiency (will parse for display)
  languages: `English (Fluent)\nFrench (Fluent)\n`,
  
  hobbies: '', // Not shown in Template 3
  portfolio_url: '', // Not shown in Template 3
  social_links: '', // Not shown in Template 3

  // References are structured for two columns
  references: `Estelle Darcy / Wardierre Inc. / CTO / Phone: 123-456-7890 / Email: hello@reallygreatsite.com
Harper Richard / Wardierre Inc`,
};

// src/pages/LivePreview.jsx (Add this new object)

const TEMPLATE_4_DATA = {
  // Template 4 Defaults (MARY ROBERTSON)
  name: "MARY ROBERTSON",
  email: "youremail@email.com",
  phone: "024 556 7854",
  // A LinkedIn URL is shown in the image
  portfolio_url: "linkedin.com/in/username", // Reusing portfolio_url field for LinkedIn
  profile: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.`,
  
  // Education items for Template 4
  education: `University of New York\nMaster of Arts\nMarketing\n2019 - 2020\n\nUniversity of Alabama\nBachelor of Education\nGraphic Design\n2019 - 2020`,
  
  // Experience items for Template 4 (Company | Location | Date\nBullet points)
  experience: `YOUR JOB TITLE | Company Name | Location | 2019 - 2020\n• Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin nec ipsum sem. Sed non felis sapien. Sed vestibulum eu quam et lorem. Donec gravida metus et turpis dapibus tempor. Sed ultricies ex non dolor gravida.
• Sed eu gravida nunc. Cras massa nisl, tempor quis ullamcorper nec, scelerisque ut nisi. Vestibulum commodo dui vitae aliquam pretium.
• Sed interdum felis vitae lacus porta, ac vehicula tortor bibendum.
• Morbi tristique feugiat felis, quis pretium leo suscipit non praesent dapibus lacinia tortor.

YOUR JOB TITLE | Company Name | Location | 2019 - 2020\n• Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin nec ipsum sem. Sed non felis sapien. Sed vestibulum eu quam et lorem. Donec gravida metus et turpis dapibus tempor. Sed ultricies ex non dolor gravida.
• Sed eu gravida nunc. Cras massa nisl, tempor quis ullamcorper nec, scelerisque ut nisi. Vestibulum commodo dui vitae aliquam pretium.
• Sed interdum felis vitae lacus porta, ac vehicula tortor bibendum.
• Morbi tristique feugiat felis, quis pretium leo suscipit non praesent dapibus lacinia tortor.

YOUR JOB TITLE | Company Name | Location | 2019 - 2020\n• Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin nec ipsum sem. Sed non felis sapien. Sed vestibulum eu quam et lorem. Donec gravida metus et turpis dapibus tempor. Sed ultricies ex non dolor gravida.
• Sed eu gravida nunc. Cras massa nisl, tempor quis ullamcorper nec, scelerisque ut nisi. Vestibulum commodo dui vitae aliquam pretium.
• Sed interdum felis vitae lacus porta, ac vehicula tortor bibendum.
• Morbi tristique feugiat felis, quis pretium leo suscipit non praesent dapibus lacinia tortor.`,
  
  // Skills as a simple list, one per line
  skills: `Attention to Detail
Verbal Communication
Executive Presentations
Collaboration
Sales and Pricing Strategy
SEO Writing
Account Management
Customer Focus
Business Management
Strategic Orientation`,
  
  languages: '', // Not explicitly shown in Template 4
  hobbies: '', // Not explicitly shown in Template 4
  social_links: '', // Reusing portfolio_url for LinkedIn, so this isn't strictly needed
  references: '', // Not shown in Template 4
};

// src/pages/LivePreview.jsx (Add this new object)

const TEMPLATE_5_DATA = {
  // Template 5 Defaults (HARRY NELSON)
  name: "HARRY NELSON",
  email: "helpshared@gmail.com",
  phone: "+0112 3456 7890",
  portfolio_url: "www.helpshared.com", 
  
  // Profile is called "ABOUT ME" in this template
  profile: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.`,
  
  // Education items for Template 5: Date\nInstitution\nDescription
  education: `2009 - 2012\nFIRST UNIVERSITY\nLorem ipsum dolor sit amet, sed do ut labore et dolore magna aliqua. Ut enim ad minim veniam.\n\n2012 - 2015\nSECOND UNIVERSITY\nLorem ipsum dolor sit amet, sed do ut labore et dolore magna aliqua. Ut enim ad minim veniam.\n\n2015 - 2017\nTHIRD UNIVERSITY\nLorem ipsum dolor sit amet, sed do ut labore et dolore magna aliqua. Ut enim ad minim veniam.`,
  
  // Experience items for Template 5: Date\nCompany\nDescription
  experience: `2017 - 2019\nFIRST COMPANY\nLorem ipsum dolor sit amet, sed do ut labore et dolore magna aliqua. Ut enim ad minim veniam.\n\n2019 - 2021\nSECOND COMPANY\nLorem ipsum dolor sit amet, sed do ut labore et dolore magna aliqua. Ut enim ad minim veniam.`,
  
  // Skills list (for dots/proficiency indicators in design) - one per line
  skills: `Web design
Graphic design
Ui design
Drawing
Animation`,
  
  languages: '', 
  
  // Hobbies list, comma-separated
  hobbies: "Football, Writing, Music, Travel",
  
  social_links: '', 
  references: '', 
};

// src/pages/LivePreview.jsx (Add this new object)

const TEMPLATE_6_DATA = {
  // Template 6 Defaults (MORGAN MAXWELL)
  name: "MORGAN Maxwell",
  email: "your.email@example.com", // Hidden in the final design but good to keep
  phone: "+123-456-7890",
  portfolio_url: "www.demowebsite.com", // Used for the website link
  
  // Profile (About Me)
  profile: `Creative and detail-oriented graphic designer with 4 years of experience in developing visually compelling designs for print and digital media. Adept at collaborating with cross-functional teams and managing multiple projects to deliver high-quality results on time and within budget.`,
  
  // Education items for Template 6: Degree\nInstitution\nYears
  education: `Bachelor of Fine Arts in Graphic Design\nPaucek and Lage University\n123 Anywhere St., Any City\n2016 - 2020`,
  
  // Skills list: Skill Name:Percentage (must be parsed)
  skills: `Graphic Design:90
Typography:87
Branding & Identity:95
Print & Digital Media:84
Project Management:92`,
  
  // Language list: Language Name:Percentage (must be parsed)
  languages: `English:94
Bengali:86
Chinese:84`,
  
  hobbies: '', 
  social_links: '', 
  references: '', 

  // Experience items for Template 6: Title\nDate | Company\nBullet points
  experience: `Senior Graphic Designer\nJune 2022 – May 2024 | Fradel and Spies Company
• Designed branding materials, marketing collateral, and digital assets, resulting in a 25% increase in client engagement.
• Collaborated with marketing and product teams to develop visually appealing and effective campaigns.
• Managed multiple design projects simultaneously, ensuring timely delivery and adherence to brand guidelines.
  
Graphic Designer\nJanuary 2020 – March 2022 | Ryn-x Company
• Created website and mobile app designs that enhanced user experience and increased engagement by 20%.
• Led the redesign of the company website, resulting in a 30% increase in web traffic and improved user feedback.
• Conducted client presentations, gathered feedback, and refined design concepts to meet client expectations.`,
};

// src/pages/LivePreview.jsx (Add this new object)
const TEMPLATE_7_DATA = {
  // Template 7 Defaults (Your Name, Accountant)
  name: "Your Name",
  email: "mail@reallysite.com", // Used in Contact Me section
  phone: "+123-456-890",
  portfolio_url: "www.realsite.com", 
  
  // Profile (About Me)
  profile: `Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper.`,
  
  // Education items for Template 7: Title\nInstitution | Date\nDepartment
  education: `Faculty of Commerce\nCairo University | May 2017 - Jul 2021\nAccounting Department`,
  
  // Skills list (simple list): Skill Name (must be parsed)
  skills: `Sales
Analytics
Programming
Office
Graphic Design
Digital Marketing
Offline Marketing
Self-Motivation`,
  
  languages: '', // Not shown in this design
  hobbies: '', 
  social_links: '', 
  references: '', 

  // Experience items for Template 7: Title\nCompany Name | Location | Date\nBullet points
  experience: `Job Position Here\nCompany Name | Location | Jan 2019 - May 2020
• Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euis
• Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euis
  
Job Position Here\nCompany Name | Location | Jan 2019 - May 2020
• Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euis
• Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euis`,
};

// src/pages/LivePreview.jsx (Add this new object)
const TEMPLATE_8_DATA = {
  // Template 8 Defaults (Your Name, Position Title)
  name: "YOUR NAME",
  email: "nameyourmail.here",
  phone: "123 456 789 988",
  portfolio_url: "www.newweb.com", 
  
  // Profile Summary (Paragraph)
  profile: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nunc lacus et urna auctor euismod et tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation. Aliquam ac blandit dolor.`,
  
  // Education items for Template 8: Title\nInstitution Name\nYears
  education: `Master Degree\nUniversity Name\n2019-2019
  
Bachelor Degree\nUniversity Name\n2013-2017`,
  
  // Skills list (simple list): Skill Name (must be parsed)
  skills: `Logo Design
Branding
Illustration
Copywriting
UI/UX Design`,
  
  // Hobbies list (simple list): Hobby Name (used for the icons)
  hobbies: `Travel
Writing
Music`,
  
  languages: '', 
  social_links: '', 
  references: '', 

  // Experience items for Template 8: Title\nCompany Name\nYears\nBullet points (first line of bullet is the description)
  experience: `Position Here\nCompany Name\n2019-2021 | 2 Years
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vulputate id lacus volutpat, consequat sit amet risus. Nullam in augue eu lectus sollicitudin dapibus.
  
Position Here\nCompany Name\n2018-2019 | 2 Years
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam vulputate id lacus volutpat, consequat sit amet risus. Nullam in augue eu lectus sollicitudin dapibus.`,
};

// src/pages/LivePreview.jsx (Add this new object)
const TEMPLATE_9_DATA = {
  // Template 9 Defaults (SOPHIA WALKER)
  name: "SOPHIA WALKER",
  email: "sophiawalker@mail.com",
  phone: "829-920-129",
  portfolio_url: "www.website.com/sophiawalker", 
  social_links: "linkedin.com/sophiawalker", // Used for the LinkedIn field
  
  // Profile Summary (Paragraph)
  profile: `A compelling summary is like a novel's incipit. It draws the recruiter's attention and entices them to keep reading. Briefly describe your professional experience, your potentials, skills, and achievements. Learn how to write a stunning resume with the Ultimate Resume Writing Guide included in your resume.`,
  
  // Education items for Template 9: Title\nUniversity Name\nLocation\nYears
  education: `YOUR DEGREE HERE\nUniversity Name\nLocation | MON YYYY - MON YYYY
  
YOUR DEGREE HERE\nUniversity Name\nLocation | MON YYYY - MON YYYY`,
  
  // Skills list (simple list): Skill Name (must be parsed)
  skills: `Your Skill Here
Your Skill Here
Your Skill Here
Your Skill Here
Your Skill Here
Your Skill Here
Your Skill Here
Your Skill Here
Your Skill Here`,
  
  languages: '', 
  hobbies: '', 
  references: '', 

  // Experience items for Template 9: Title\nCompany Name | Location\nDate Range\nBullet points
  experience: `JOB TITLE\nCompany Name | Location\nMON YYYY - Present
• List key responsibilities and achievements with bullet points.
• Prefer achievements and data-backed results if you can.
• Use numbers and metrics to describe what you accomplished.
• Example of a strong bullet point: 'Increased engagement on managed social media accounts by 30% in 6 months.'
  
JOB TITLE\nCompany Name | Location\nMON YYYY - MON YYYY
• Carefully read the job ads and tailor each application to the job description to increase your chance of an interview.
• You can learn how to write winning bullet points by reading our Guide (it's free with every resume!)
• Begin each bullet point with strong action verbs, i.e. 'Crafted', 'Spearheaded', 'Authored'
• Be specific. Don't just tell HR what you've done, show them the results you achieved.
  
JOB TITLE\nCompany Name | Location\nMON YYYY - MON YYYY
• Did you know that 99% of top Fortune Companies use ATS software, but three out of four resumes get disqualified by the ATS because of their format?
• Choosing an ATS-Compliant Resume is the first step to successful job hunting.
• We designed our resumes to be both aesthetically pleasing and 100% ATS-Compliant to help you land your dream job.`,
};

// src/pages/LivePreview.jsx (Add this new object)
const TEMPLATE_10_DATA = {
  // Template 10 Defaults
  name: "YOUR NAME",
  email: "hello@reallygreatsite.com",
  phone: "+123-456-7890",
  portfolio_url: "www.reallygreatsite.com", 
  address: "123 Anywhere St., Any City",
  
  // Profile Summary (Paragraph for the 'About Me' section)
  profile: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent erat lacus, condimentum quis hendrerit at, convallis ac quam. Nam faucibus quis dui vel mollis. Cras tincidunt ligula nec nisi vulputate ornare. Quisque ac dapibus orci. Aliquam pretium tortor a imperdiet facilisis. Etiam lectus leo sed auctor iaculis.`,
  
  // Education items for Template 10: University\nDegree\nYears
  education: `BORCELLE UNIVERSITY\nBachelor of Science in Psychology\n2015-2018
  
FAUGET UNIVERSITY\nBachelor of Business Management\n2015-2018`,
  
  // Skills list (simple list): Skill Name (must be parsed)
  skills: `Account management
Strategic and social selling
Proficient in using CRM software
Academic Writing
Business research
Critical Thinking
Project Management
Content Development`,
  
  // Certifications/Awards: Title\nInstitution\nYears
  certifications: `MARKETING SUMMIT 2018\nBorcelle Business Academy\n2017 - 2018
  
SOCIAL MEDIA MARKETING CLASS\nBorcelle Business Academy\n2017 - 2018`,
  
  languages: '', 
  hobbies: '', 
  social_links: '', 
  references: '', 

  // Experience items for Template 10: Title\nCompany (Years)\nDetails (Paragraph)
  experience: `BUSINESS CONSULTANT\nFauget Company (2022-Present)
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent erat lacus, condimentum quis hendrerit at, convallis ac quam. Nam faucibus quis dui vel mollis. Cras tincidunt ligula nec nisi vulputate ornare. Quisque ac dapibus orci. Aliquam pretium tortor a imperdiet facilisis. Etiam lectus leo sed auctor iaculis. Aenean eget eros tellus. Pellentesque ac lacus vel libero egestas suscipit. Integer id ex risus.
Cras mollis urna justo, vel hendrerit nunc accumsan at. Integer scelerisque felis ante, sed fringilla justo imperdiet ut. Aliquam sed volutpat metus. Duis rutrum tellus ac ornare mollis. Morbi dapibus, sapien ac malesuada viverra.
  
ACCOUNT SALES EXECUTIVE\nLiceria & Co. (2019-2022)
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent erat lacus, condimentum quis hendrerit at, convallis ac quam. Nam faucibus quis dui vel mollis. Cras tincidunt ligula nec nisi vulputate ornare. Quisque ac dapibus orci. Aliquam pretium tortor a imperdiet facilisis. Etiam lectus leo sed auctor iaculis. Aenean eget eros tellus. Pellentesque ac lacus vel libero egestas suscipit. Integer id ex risus.
  
SENIOR PROPERTY MANAGER\nFauget Company (2017-2018)
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent erat lacus, condimentum quis hendrerit at, convallis ac quam. Nam faucibus quis dui vel mollis. Cras tincidunt ligula nec nisi vulputate ornare. Quisque ac dapibus orci. Aliquam pretium tortor a imperdiet facilisis. Etiam lectus leo sed auctor iaculis. Aenean eget eros tellus. Pellentesque ac lacus vel libero egestas suscipit. Integer id ex risus.`,
};

// src/pages/LivePreview.jsx (Add this new object)
const TEMPLATE_11_DATA = {
  // Template 11 Defaults (DONNA STROUPE)
  name: "DONNA STROUPE",
  email: "hello@reallygreatsite.com",
  phone: "+123-456-7890",
  address: "123 Anywhere St., Any City",
  portfolio_url: "reallygreatsite.com", 
  
  // Profile Summary (About Me)
  profile: `I am a Sales Representative who initializes and manages relationships with customers. They serve as their point of contact and lead from initial outreach through the making of the final purchase by them or someone in their household.`,
  
  // Education items for Template 11: Degree\nUniversity\nYears
  education: `BA Sales and Commerce\nWardiere University\n2011 - 2016
  
BA Sales and Commerce\nWardiere University\n2011 - 2016`,
  
  // Skills list (simple list)
  skills: `Fast-moving Consumer Goods
Packaged Consumer Goods
Sales
Corporate sales account management
Experience in retail`,
  
  // Language list (simple list)
  languages: `English
French`,

  // References: Name | Title | Phone | Email (separated by \n\n for the two blocks)
  references: `Estelle Darcy | Wardiere Inc. / CEO | Phone: +123-456-7890 | Email: hello@reallygreatsite.com
  
Harper Russo | Wardiere Inc. / CEO | Phone: +123-456-7890 | Email: hello@reallygreatsite.com`,
  
  // Experience items for Template 11: Title\nDate Range\nCompany\nBullet points
  experience: `Consumer Goods Seller\nAug 2018 - present\nTimmerman Industries
• Offer consumer goods packages to corporate and clients
• Meet with clients every quarter to update or renew services
• Train junior sales agents
  
FMCG Sales Agent\nJul 2015 - Aug 2018\nTimmerman Industries
• Visited corporate client offices to offer latest products
• Built relationships with clients to maintain sales goals and create new opportunities
  
Sales Agent\nAug 2014 - Jul 2015\nTimmerman Industries
• Visited corporate client offices to offer latest products`,
};

// src/pages/LivePreview.jsx (Add this new object)
const TEMPLATE_12_DATA = {
  // Template 12 Defaults (CAREN ANNE A. OPRIAZA)
  name: "CAREN ANNE A. OPRIAZA",
  email: "carenopriaza@icloud.com",
  phone: "09066355008",
  address: "201 Divine Mercy Compound F.Antonio St Malinao Pasig City",
  portfolio_url: "", // Not explicitly used in the design
  
  // Profile Summary (About Me) - Note the very informal/personal tone in the original.
  profile: `I'M 19 YEAR OLD. IM DONE ON MY SENIOR HIGH SCHOOL ACCOUNTANCY BUSINESS AND MANAGEMENT IN ARELLANO UNIVERSITY.OTHER THAN THAT, I AM DEPENDABLE PERSON WHO IS GREAT AT TIME MANAGEMENT. I ALWAYS PUT AN EFFORT TO THE TASK THAT ASSIGN ON ME AND FINISH IT ON TIME. I AM ALSO A HONEST AND TRUSTWORTHY PERSON SO EVERYONE CAN TRUST ON ME.`,
  
  // Education items for Template 12: Level- School Name\nDate Range
  education: `Elementary- Pasig Central Elementary school\nJune 2009 - March 2015
  
Junior High school- Sagad High School\nJune 2015 - March 2019
  
Senior High School- Arellano University\nAugust 2019 - September 2021`,
  
  // Skills list (simple bullet list)
  skills: `Teamwork
Leadership
Time Management
Good listener
adaptability and flexibility
Strong work ethic`,
  
  // Language list (simple list)
  languages: `English
Filipino`,

  references: '', 
  
  // Experience items for Template 12: •Date Range Company\n•Position: Role
  experience: `•october 2020 - March 2021 Brown sugar milktea Shop\n•Position: Service Crew/ Cashier
  
•september 2021 December 2021 warehouse\n•Position: packer
  
•December 2021 January 2022 Pasig City Hall\n•Position: SPES
  
•February 2022 july 2022 Crazyj Foodhub Frotea\n•Position: Service Crew/Cashier`,
};
// --- 3. CONFIGURATION MAPS ---

// Maps template name to its React component
const templateMap = {
    "Template 1": Template1, 
    "Template 2": Template2, 
    "Template 3": Template3,
    "Template 4": Template4,
    "Template 5": Template5,
    "Template 6": Template6,
    "Template 7": Template7,
    "Template 8": Template8,
    "Template 9": Template9,
    "Template 10": Template10,
    "Template 11": Template11,
    "Template 12": Template12,
    // Add "Template 3": Template3, etc., here later
};

// Maps template name to its default data object
const DEFAULT_DATA_MAP = {
    "Template 1": TEMPLATE_1_DATA,
    "Template 2": TEMPLATE_2_DATA,
    "Template 3": TEMPLATE_3_DATA,
    "Template 4": TEMPLATE_4_DATA,
    "Template 5": TEMPLATE_5_DATA,
    "Template 6": TEMPLATE_6_DATA,
    "Template 7": TEMPLATE_7_DATA,
    "Template 8": TEMPLATE_8_DATA,
    "Template 9": TEMPLATE_9_DATA,
    "Template 10": TEMPLATE_10_DATA,
    "Template 11": TEMPLATE_11_DATA,
    "Template 12": TEMPLATE_12_DATA,
    // Add "Template 3": TEMPLATE_3_DATA, here later
};


// Defines which fields are visible for each template
const TEMPLATE_FIELDS = {
    "Template 1": ['name', 'email', 'phone', 'profile', 'education', 'skills', 'languages', 'hobbies', 'experience'], 
    "Template 2": ['name', 'email', 'phone', 'profile', 'education', 'skills', 'experience', 'social_links', 'portfolio_url'], 
    "Template 3": ['name', 'email', 'phone', 'profile', 'education', 'skills', 'languages', 'references', 'experience'],
    "Template 4": ['name', 'email', 'phone', 'portfolio_url', 'profile', 'education', 'skills', 'experience'], 
    "Template 5": ['name', 'email', 'phone', 'portfolio_url', 'profile', 'education', 'skills', 'hobbies', 'experience'], 
    "Template 6": ['name', 'phone', 'portfolio_url', 'profile', 'education', 'skills', 'languages', 'experience'],
    "Template 7": ['name', 'phone', 'portfolio_url', 'profile', 'education', 'skills', 'experience'],
    "Template 8": ['name', 'phone', 'email', 'portfolio_url', 'profile', 'education', 'skills', 'hobbies', 'experience'],
    "Template 9": ['name', 'phone', 'email', 'portfolio_url', 'social_links', 'profile', 'education', 'skills', 'experience'],
    "Template 10": ['name', 'phone', 'email', 'portfolio_url', 'address', 'profile', 'education', 'skills', 'certifications', 'experience'],
    "Template 11": ['name', 'email', 'phone', 'address', 'portfolio_url', 'profile', 'education', 'skills', 'languages', 'references', 'experience'],
    "Template 12": ['name', 'phone', 'email', 'address', 'profile', 'education', 'skills', 'languages', 'experience'],
    // Add rules for other templates here later
};


// --- 4. LivePreview Component ---
          <Link to="/templates" className="cta-btn">
            Get Started
          </Link>
const LivePreview = () => {
  const { state } = useLocation(); 
  const selectedTemplate = state?.template;

  const selectedTemplateName = selectedTemplate?.name || "Template 1";
  const TemplateComponent = templateMap[selectedTemplateName] || Template1;
  const requiredFields = TEMPLATE_FIELDS[selectedTemplateName] || TEMPLATE_FIELDS["Template 1"];

  // Initialize state with the correct template's data
  const [resumeData, setResumeData] = useState(DEFAULT_DATA_MAP[selectedTemplateName] || TEMPLATE_1_DATA);
  const previewRef = useRef(null); 

  // EFFECT HOOK: SWITCHES DATA WHEN TEMPLATE IS CHANGED
  useEffect(() => {
      // Load the correct default data when the template name changes
      const newDefaultData = DEFAULT_DATA_MAP[selectedTemplateName] || TEMPLATE_1_DATA;
      setResumeData(newDefaultData);
  }, [selectedTemplateName]); 
  // ----------------------------------------------------


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setResumeData((prevData) => ({
      // Use Object.assign or spread to ensure all fields are present (even empty ones)
      ...prevData,
      [name]: value,
    }));
  };

  const handleDownload = () => {
    const element = previewRef.current;
    if (element) {
      const opt = {
        margin: 0, 
        filename: `${resumeData.name.replace(/\s/g, '_')}_resume.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      };
      
      html2pdf().set(opt).from(element).save();
    }
  };

  return (
    <div className="builder-page">
      
      {/* -------------------- Form Input Panel (Editor) -------------------- */}
      <div className="form-panel">
        <h2 className="panel-heading">Edit Resume Details for {selectedTemplateName}</h2>
        
        {/* Renders the dynamic input fields */}
        <FormBuilder
            resumeData={resumeData}
            handleInputChange={handleInputChange}
            requiredFields={requiredFields}
        />

        <button className="download-btn" onClick={handleDownload}>
          Download Resume
        </button>
      </div>

      {/* -------------------- Live Preview Panel -------------------- */}
      <div className="preview-panel">
        <h2 className="panel-heading">Live Preview</h2>
        
        <div className="resume-preview-content" ref={previewRef}>
            <TemplateComponent data={resumeData} />
        </div>
      </div>
    </div>
  );
};

export default LivePreview;