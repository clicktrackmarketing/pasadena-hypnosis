import Link from 'next/link';

export function PricingArticle() {
  return (
    <div className="space-y-6 text-[17px] leading-[1.8] text-[#4B5468] sm:text-[18px] [&_a]:text-[#365886] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-5 [&_h2]:font-heading [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:text-[#2E2F3D] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
      <p>The more useful number for your budget is what you’ll spend before you decide whether to continue. You can agree on that point before you pay for a first visit.</p>
      <h2>What would I pay for several visits?</h2>
      <p>At the <Link href="/pricing">published rate</Link>, two standard sessions cost $400 and three cost $600. Those are examples for budgeting. How many visits make sense depends on your goal and what you notice between appointments.</p>
      <p>Suppose you want to feel more comfortable speaking at work. Your next team meeting is in two weeks. You could budget $200 for one session, try what you practiced at the meeting and then decide whether another appointment would be useful.</p>
      <p>Write down one thing you want to do differently, such as asking a question before the meeting ends. Afterward, jot down what you tried and where you got stuck. That gives you something concrete to discuss if you return.</p>
      <h2>Why is smoking cessation priced separately?</h2>
      <p>The <Link href="/services/smoking-cessation">$400 smoking cessation program</Link> offers two ways to organize your quit day. One option is a single appointment lasting about 90 minutes. The other gives you a preparation visit and a second appointment on your chosen quit date.</p>
      <p>If you’re comparing the two options, think about when you want help. Would you like to plan with someone a few days ahead, or do you already have a plan you want to work through on quit day?</p>
      <h2>How do I compare two quotes?</h2>
      <p>Imagine one office quotes $150 for 45 minutes and another quotes $200 for an hour. The hourly rate is identical, but the shorter visit costs $50 less out of pocket. Now imagine the first office requires four visits up front. Your initial payment would be $600.</p>
      <p>A few questions can tell you more than a list of hourly rates.</p>
      <ul>
        <li>How long will I spend with the practitioner, including the initial conversation?</li>
        <li>Can I book one appointment at a time? If I buy a package, when do unused visits expire?</li>
        <li>Is there a separate fee for follow-up calls, recordings or other materials?</li>
        <li>What would I owe if I had to reschedule or cancel?</li>
      </ul>
      <p>Ask for the answers in writing so you can compare the total amount due, the time you’ll get and how easily you can change your plans.</p>
      <h2>Will insurance pay for hypnotherapy?</h2>
      <p>Before you budget for reimbursement, ask your insurer about the exact service and practitioner. Have the practitioner’s name and credentials handy. Ask whether your plan covers visits with someone who holds that qualification, whether you need a referral and what you would pay yourself.</p>
      <p>If the insurer needs documentation, ask the practice what it can provide before you book. Until you know what your plan will pay, use the full fee in your budget.</p>
      <h2>Is an online appointment less expensive?</h2>
      <p>The <Link href="/services/online-hypnotherapy">online fee</Link> at Pasadena Hypnosis is the same as the office fee. Your total cost may still be different. Consider travel time, parking and whether you’ll have a quiet, private place for a video call.</p>
      <h2>What if I only want to spend $200?</h2>
      <p>Say so on the <Link href="/book">free discovery call</Link>. A useful opening is “I can budget for one visit. What could we work on in that time, and how would I decide whether to come back?” Listen for a clear answer about what’s realistic within your budget.</p>
    </div>
  );
}
