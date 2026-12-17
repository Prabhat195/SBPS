import FaqItem from "./FeedbackCard";

const faqs = [
  {
    question: "What is MentorWhiz?",
    answer:
      "MentorWhiz is an online platform connecting users with top mentors for live meetings, mentorship guidance.",
  },
  {
    question: "Does MentorWhiz offer internship opportunities?",
    answer:
      "Yes, MentorWhiz provides internship opportunities with companies where students can engage in tasks and earn valuable experience.",
  },
  {
    question: "How does MentorWhiz work?",
    answer:
      "Users can browse our list of mentors, book live meetings, and connect via Meeting for personalized mentoring sessions",
  },
  {
    question: "Who are the mentors on MentorWhiz?",
    answer:
      "Our mentors are experts in their fields, carefully selected based on their knowledge, experience, and ability to provide valuable guidance.",
  },
  {
    question: "How do I book a session with a mentor on MentorWhiz?",
    answer:
      "Simply browse our list of mentors, select the one you'd like to meet with, and book a session at a time that works for you",
  },
  {
    question: "How do I join a meeting with my mentor?",
    answer:
      "Once your meeting is scheduled, you'll see meeting on dashboard meeting page. Simply click on the link at the scheduled time to join the meeting.",
  },
  // Add more FAQ items as needed
];

const FAQSection = () => {
  return (
    <div className="max-w-3xl px-4 py-8 mx-auto">
      <h1 className="mb-8 text-3xl font-bold text-center">FAQs</h1>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <FaqItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
};

export default FAQSection;
