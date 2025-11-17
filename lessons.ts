export interface Lesson {
  day: number;
  title: string;
  description: string;
  lines: string[];
}

export const LESSONS: Lesson[] = [
  {
    day: 1,
    title: "Foundation: High-frequency words",
    description: "Master basic short words and 'ies' plurals",
    lines: [
      "the the who like the who the",
      "this that what when where",
      "stories cities flies tries",
      "the quick stories like that",
      "who tries when cities are the",
      "this is the first line",
      "stories from cities and flies",
      "the who what when tries",
      "like this that where flies",
      "cities have stories that tries"
    ]
  },
  {
    day: 2,
    title: "Foundation: More basics",
    description: "Continue with common words and patterns",
    lines: [
      "have been some said they",
      "from with what were there",
      "babies ladies parties duties",
      "they have been there with some",
      "said what were from parties",
      "ladies and babies at duties",
      "some said they were there",
      "from parties with babies",
      "what duties have been ladies",
      "there were some said babies"
    ]
  },
  {
    day: 3,
    title: "Pattern: TION words (part 1)",
    description: "Focus on -tion ending words",
    lines: [
      "nation station action motion",
      "position condition addition",
      "the nation has a position",
      "station with action and motion",
      "condition for addition is set",
      "action from the station position",
      "nation sets condition for motion",
      "addition to the action station",
      "position and condition matter",
      "the motion creates action"
    ]
  },
  {
    day: 4,
    title: "Pattern: TION words (part 2)",
    description: "More -tion endings with context",
    lines: [
      "relation creation vacation",
      "education location solution",
      "the relation shows creation",
      "vacation at this location",
      "education brings solution",
      "creation from relation works",
      "location for vacation matters",
      "solution through education",
      "the creation needs relation",
      "education at that location"
    ]
  },
  {
    day: 5,
    title: "Pattern: TED endings",
    description: "Practice past tense -ted words",
    lines: [
      "started wanted created related",
      "located educated completed",
      "they started and wanted more",
      "created what was related",
      "located where educated happens",
      "completed what they started",
      "wanted and created solutions",
      "related to what was located",
      "educated and then completed",
      "started when they wanted this"
    ]
  },
  {
    day: 6,
    title: "Pattern: ING words (part 1)",
    description: "Present continuous -ing endings",
    lines: [
      "starting wanting creating",
      "locating educating completing",
      "they are starting now",
      "wanting what was creating",
      "locating while educating",
      "completing what started",
      "creating and wanting more",
      "educating while locating",
      "starting the completing process",
      "wanting and creating together"
    ]
  },
  {
    day: 7,
    title: "Review: Week 1 patterns",
    description: "Combine all learned patterns",
    lines: [
      "the nation started creating action",
      "stories from cities where they wanted",
      "education was starting at the location",
      "babies and ladies wanted vacation",
      "completing the motion with relation",
      "cities have been creating solutions",
      "the station was locating position",
      "wanting education from that nation",
      "stories were starting with action",
      "ladies said they wanted creation"
    ]
  },
  {
    day: 8,
    title: "Pattern: MENT endings",
    description: "Focus on -ment suffix words",
    lines: [
      "movement statement treatment",
      "development equipment moment",
      "the movement shows development",
      "statement about treatment works",
      "equipment for that moment",
      "development from movement",
      "treatment with equipment here",
      "moment for the statement",
      "the development needs movement",
      "statement during treatment time"
    ]
  },
  {
    day: 9,
    title: "Pattern: ABLE endings",
    description: "Adjectives with -able suffix",
    lines: [
      "available capable comfortable",
      "reliable valuable reasonable",
      "the available equipment is valuable",
      "capable and reliable workers",
      "comfortable with reasonable terms",
      "valuable and available now",
      "reliable with comfortable setup",
      "reasonable and capable team",
      "the comfortable and reliable option",
      "available when reasonable"
    ]
  },
  {
    day: 10,
    title: "Mixed patterns: TION + MENT",
    description: "Combine -tion and -ment words",
    lines: [
      "the position requires movement",
      "education brings development",
      "action creates statement",
      "location needs equipment",
      "treatment shows relation",
      "development through education",
      "statement about the position",
      "equipment for action here",
      "relation brings movement",
      "the motion needs treatment"
    ]
  },
  {
    day: 11,
    title: "Mixed patterns: ING + ABLE",
    description: "Combine -ing and -able words",
    lines: [
      "starting with available resources",
      "creating valuable solutions",
      "locating comfortable spaces",
      "wanting reliable results",
      "completing reasonable tasks",
      "educating capable students",
      "developing comfortable habits",
      "finding available options",
      "building reliable systems",
      "making reasonable choices"
    ]
  },
  {
    day: 12,
    title: "Pattern: ANCE endings",
    description: "Focus on -ance suffix words",
    lines: [
      "performance importance distance",
      "balance guidance instance",
      "the performance shows importance",
      "distance requires balance",
      "guidance for this instance",
      "importance of performance",
      "balance with proper guidance",
      "instance where distance matters",
      "the importance of balance",
      "guidance during performance"
    ]
  },
  {
    day: 13,
    title: "Pattern: ENCE endings",
    description: "Focus on -ence suffix words",
    lines: [
      "experience presence difference",
      "reference conference evidence",
      "the experience shows difference",
      "presence at the conference",
      "evidence for reference",
      "difference in experience",
      "conference with presence",
      "reference shows evidence",
      "the presence makes difference",
      "evidence from experience"
    ]
  },
  {
    day: 14,
    title: "Review: Week 2 patterns",
    description: "Combine weeks 1-2 patterns",
    lines: [
      "the development started with movement",
      "creating available and valuable solutions",
      "education requires comfortable equipment",
      "performance shows the importance",
      "locating reliable and capable workers",
      "experience brings difference",
      "the statement about treatment",
      "conference with proper guidance",
      "wanting reasonable and reliable results",
      "presence at the nation station"
    ]
  },
  {
    day: 15,
    title: "Complex: Multi-syllable practice",
    description: "Longer words with patterns",
    lines: [
      "organization communication information",
      "understanding relationship opportunity",
      "the organization needs communication",
      "understanding the relationship",
      "information creates opportunity",
      "communication brings understanding",
      "relationship within organization",
      "opportunity from information",
      "the understanding of relationship",
      "information about organization"
    ]
  },
  {
    day: 16,
    title: "Complex: Business terms",
    description: "Professional vocabulary practice",
    lines: [
      "management implementation responsibility",
      "administration collaboration coordination",
      "the management shows responsibility",
      "implementation needs coordination",
      "administration with collaboration",
      "responsibility for management",
      "coordination during implementation",
      "collaboration in administration",
      "the implementation of coordination",
      "responsibility through collaboration"
    ]
  },
  {
    day: 17,
    title: "Complex: Technical terms",
    description: "Technology and science words",
    lines: [
      "technology innovation integration",
      "application configuration optimization",
      "the technology enables innovation",
      "integration with application",
      "configuration for optimization",
      "innovation through technology",
      "application needs integration",
      "optimization of configuration",
      "the integration creates application",
      "configuration drives innovation"
    ]
  },
  {
    day: 18,
    title: "Sentences: Simple structures",
    description: "Full sentence practice begins",
    lines: [
      "The nation started its development program yesterday.",
      "We are creating valuable solutions for everyone.",
      "Education brings important changes to communities.",
      "They wanted comfortable and reliable equipment.",
      "The performance showed remarkable improvement.",
      "Creating technology requires careful planning.",
      "Understanding the relationship takes time and effort.",
      "The organization provides excellent opportunities.",
      "We need better communication between teams.",
      "Implementation of the solution started today."
    ]
  },
  {
    day: 19,
    title: "Sentences: Compound structures",
    description: "Longer sentences with connections",
    lines: [
      "The organization started development, and results were immediate.",
      "We created solutions while maintaining quality and performance.",
      "Education requires resources, but it provides lasting benefits.",
      "They wanted equipment that was both reliable and comfortable.",
      "The conference started early, and attendance was excellent.",
      "Creating innovation needs research, planning, and coordination.",
      "Understanding takes time, yet the benefits are worth it.",
      "Communication improved performance across the organization.",
      "Implementation began yesterday, and progress continues today.",
      "The relationship between teams strengthened collaboration."
    ]
  },
  {
    day: 20,
    title: "Sentences: Complex structures",
    description: "Advanced sentence patterns",
    lines: [
      "When the organization implemented the solution, performance improved significantly.",
      "The development team created innovative applications that transformed operations.",
      "Although challenges existed, the collaboration between teams produced results.",
      "Understanding the importance of communication enhances relationship building.",
      "Because education provides opportunities, communities invest in development.",
      "The implementation that started yesterday continues to show progress.",
      "While maintaining quality standards, the team increased production capacity.",
      "Creating sustainable solutions requires balancing multiple considerations.",
      "The conference participants shared experiences that inspired innovation.",
      "After evaluating available options, management selected the optimal configuration."
    ]
  },
  {
    day: 21,
    title: "Review: Week 3 progress",
    description: "Comprehensive pattern review",
    lines: [
      "The organization's development strategy focuses on sustainable innovation.",
      "Creating valuable solutions requires understanding customer needs and expectations.",
      "Education programs provide opportunities for professional growth and advancement.",
      "Implementation of new technology improves operational efficiency and performance.",
      "Effective communication strengthens relationships and enhances collaboration.",
      "Management takes responsibility for coordinating complex development projects.",
      "The application integrates multiple systems while maintaining reliable performance.",
      "Conference participants discussed strategies for organizational transformation.",
      "Optimizing configuration settings improves system performance significantly.",
      "Building relationships through collaboration creates lasting value for everyone."
    ]
  },
  {
    day: 22,
    title: "Speed building: Short bursts",
    description: "Quick, repetitive practice",
    lines: [
      "the quick brown fox jumps over the lazy dog",
      "pack my box with five dozen liquor jugs",
      "how quickly daft jumping zebras vex",
      "quick zephyrs blow vexing daft Jim",
      "the five boxing wizards jump quickly",
      "bright vixens jump quickly over dogs",
      "quick brown dogs jump over lazy foxes",
      "waltz nymph for quick jigs vex bud",
      "sphinx of black quartz judge my vow",
      "two driven jocks help fax my big quiz"
    ]
  },
  {
    day: 23,
    title: "Speed building: Common phrases",
    description: "Frequently used expressions",
    lines: [
      "Thank you for your time and consideration today.",
      "Please let me know if you have any questions.",
      "I look forward to hearing from you soon.",
      "We appreciate your interest in our services.",
      "The meeting is scheduled for tomorrow morning.",
      "Please review the attached document carefully.",
      "Let me know if you need any additional information.",
      "We will get back to you as soon as possible.",
      "Thank you for bringing this to our attention.",
      "I hope this message finds you well today."
    ]
  },
  {
    day: 24,
    title: "Speed building: Technical typing",
    description: "Programming and technical terms",
    lines: [
      "function calculateTotal(price, quantity) { return price * quantity; }",
      "const result = await fetchData(apiUrl, headers);",
      "if (condition === true) { executeFunction(); }",
      "import React from 'react'; export default Component;",
      "SELECT * FROM users WHERE created_at > NOW();",
      "for (let i = 0; i < array.length; i++) { }",
      "const handleClick = (event) => { event.preventDefault(); }",
      "git commit -m 'Add new feature implementation'",
      "npm install react-router-dom --save",
      "docker run -p 8080:80 nginx:latest"
    ]
  },
  {
    day: 25,
    title: "Accuracy focus: Tricky patterns",
    description: "Commonly mistaken letter combinations",
    lines: [
      "receive achieve believe deceive perceive",
      "separate desperate moderate elaborate",
      "definitely immediately approximately",
      "accommodate recommend occasion",
      "maintenance resistance assistance",
      "conscience conscious conscientious",
      "privilege privilege privilege",
      "rhythm algorithm logarithm",
      "embarrass harass assess possess",
      "weird seize either neither leisure"
    ]
  },
  {
    day: 26,
    title: "Accuracy focus: Double letters",
    description: "Words with repeated letters",
    lines: [
      "success necessary accommodate committee",
      "opportunity professor address assess",
      "beginning occurrence millennium",
      "possess process access excess",
      "commission mission permission",
      "different efficient sufficient",
      "apparently apparently apparently",
      "tomorroworroworrow",
      "parallel barrel quarrel",
      "accept accept accept except"
    ]
  },
  {
    day: 27,
    title: "Comprehensive practice: Paragraphs",
    description: "Full paragraph typing",
    lines: [
      "Technology continues to transform how we work and communicate in modern society.",
      "Effective communication requires clarity, purpose, and understanding of your audience.",
      "Organizations that invest in employee development see improved performance and retention.",
      "The implementation of new systems requires careful planning and stakeholder engagement.",
      "Creating sustainable solutions involves balancing economic, social, and environmental factors.",
      "Professional growth depends on continuous learning and adapting to changing circumstances.",
      "Successful collaboration requires trust, respect, and clear communication between team members.",
      "Innovation emerges when organizations encourage experimentation and accept calculated risks.",
      "Digital transformation is reshaping industries and creating new opportunities for growth.",
      "Building strong relationships takes time, effort, and consistent communication."
    ]
  },
  {
    day: 28,
    title: "Comprehensive practice: Business writing",
    description: "Professional communication",
    lines: [
      "Dear valued customer, we appreciate your continued support and loyalty to our company.",
      "Following our recent meeting, I wanted to summarize the key action items we discussed.",
      "The project timeline has been adjusted to accommodate the additional requirements.",
      "Please find attached the quarterly report summarizing our performance and achievements.",
      "We are committed to providing exceptional service and exceeding your expectations.",
      "Thank you for your patience and understanding during this transition period.",
      "The implementation schedule will be shared with all stakeholders by end of week.",
      "We value your feedback and use it to continuously improve our products and services.",
      "Our team is dedicated to delivering high-quality results on time and within budget.",
      "Please do not hesitate to contact us if you have any questions or concerns."
    ]
  },
  {
    day: 29,
    title: "Final test: Speed assessment",
    description: "Timed typing test for WPM",
    lines: [
      "The development of technology has fundamentally changed the way people communicate and interact with each other in the modern world.",
      "Organizations must adapt to rapidly changing market conditions by implementing innovative solutions and maintaining flexibility in their operations.",
      "Effective leadership requires the ability to inspire teams, make difficult decisions, and maintain focus on long-term strategic objectives.",
      "Education plays a crucial role in preparing individuals for success in an increasingly complex and interconnected global economy.",
      "Communication skills are essential for building strong professional relationships and advancing in any career field or industry.",
      "Understanding the importance of work-life balance contributes to improved productivity, job satisfaction, and overall well-being.",
      "Technology continues to create new opportunities while also presenting challenges that require careful consideration and planning.",
      "The ability to adapt to change and learn new skills quickly has become increasingly important in today's fast-paced environment.",
      "Successful project management depends on clear communication, realistic planning, and effective coordination among team members.",
      "Innovation requires creativity, persistence, and willingness to take calculated risks in pursuit of breakthrough solutions."
    ]
  },
  {
    day: 30,
    title: "Final test: Accuracy assessment",
    description: "Focus on precision and consistency",
    lines: [
      "Congratulations on completing this thirty-day typing practice program successfully.",
      "Your commitment to daily practice has developed muscle memory and improved typing accuracy.",
      "Consistent practice is the foundation for achieving and maintaining high typing speeds.",
      "The skills you have developed will benefit you throughout your professional career.",
      "Remember that maintaining accuracy is more important than achieving maximum speed.",
      "Continue practicing regularly to preserve and enhance the skills you have acquired.",
      "Each person's journey to typing mastery follows a unique path with individual challenges.",
      "Celebrate your progress and recognize the significant improvement you have made.",
      "The techniques and patterns you practiced will serve you well in all future typing tasks.",
      "Thank you for your dedication and commitment to improving your typing skills."
    ]
  }
];