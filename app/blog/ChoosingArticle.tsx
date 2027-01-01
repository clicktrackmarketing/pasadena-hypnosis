import Link from 'next/link';

export function ChoosingArticle() {
  return (
    <div className="space-y-6 text-[17px] leading-[1.8] text-[#4B5468] sm:text-[18px] [&_a]:text-[#365886] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-5 [&_h2]:font-heading [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:text-[#2E2F3D] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
      <p>Try giving each practitioner the same example. “I’m comfortable presenting to colleagues, but I freeze when a client interrupts. What would we do in a session?”</p>
      <p>Listen for what they ask next. Someone who asks when you lose your place and what you’d like to do instead is already helping you define what a useful session would look like.</p>
      <h2>What does “clinical hypnotherapist” mean?</h2>
      <p>The title alone doesn’t tell you whether someone holds a medical or mental health license. Ask who issued their certification and what training it required. If they also mention a professional license, ask for the issuing board and license number. You can check many licenses through the <a href="https://search.dca.ca.gov/">state’s DCA License Search</a>.</p>
      <p>At Pasadena Hypnosis, <Link href="/meet-jason">Jason Meissner</Link> is a Certified Clinical Hypnotherapist. He earned his diploma in clinical hypnotherapy with honors from the Hypnosis Motivation Institute in 2016. For help evaluating or treating a medical or mental health condition, start with a licensed clinician.</p>
      <h2>What might I do in a first session?</h2>
      <p>Take the presentation example. Perhaps you know the answer to the client’s question, but once you’ve answered it, you can’t remember where you were. That’s a more specific goal to work on than “be a confident speaker.”</p>
      <p>You might rehearse pausing, answering the question and finding your place in your notes. Ask how the practitioner would guide that rehearsal and how you can signal that you’d like to pause or change direction.</p>
      <p>The <a href="https://my.clevelandclinic.org/health/treatments/22676-hypnosis">Cleveland Clinic overview of hypnosis</a> describes how focused attention works. You can use it to prepare questions if you’re worried about losing control or feeling uncomfortable.</p>
      <h2>Six questions to ask on a consultation call</h2>
      <p>Choose the questions that matter most to you. Leave room to write down the answers, especially any limits on what the practitioner can offer.</p>
      <ul>
        <li>Where did you train, and what supervised practice did you complete?</li>
        <li>How have you approached a goal like mine? What would make you refer me to someone else?</li>
        <li>How would this fit with the care I already receive from my doctor or therapist?</li>
        <li>What would I do during a first visit, and what could I practice afterward?</li>
        <li>How would we decide whether another appointment is worthwhile?</li>
        <li>What is the total fee, and what happens if I need to change the appointment?</li>
      </ul>
      <h2>Should I meet in person or online?</h2>
      <p>If you’re traveling from Los Angeles to Pasadena, check the route at the time you’d actually leave. For a weekday appointment, factor in the return trip, too. Ask about parking and building access before settling on a time.</p>
      <p>An <Link href="/services/online-hypnotherapy">online session</Link> can save the commute if you have a private room and a reliable connection. If you share a home and worry about being overheard, an office may make it easier to speak freely.</p>
      <h2>When should I keep looking?</h2>
      <p>Take time to reconsider if someone guarantees a cure, pressures you to buy several visits before answering questions or tells you to stop prescribed treatment. Discuss any changes to your care with the clinician responsible for it.</p>
      <p>A good final check is whether you could explain the proposed session to a friend, including what you’ll pay and what you’ll do if it doesn’t help.</p>
      <h2>What does a session cost at Pasadena Hypnosis?</h2>
      <p>Pasadena Hypnosis offers <Link href="/services/hypnotherapy-sessions">60-minute sessions</Link> for $200 online or at 1910 Huntington Drive in South Pasadena. Smoking cessation has <Link href="/pricing">separate pricing</Link>.</p>
      <p>You can bring your example to a <Link href="/book">free discovery call</Link> with Jason Meissner. If you’re weighing several options, use this <Link href="/blog/how-much-does-hypnotherapy-cost">guide to comparing session costs</Link> to work out what you’d pay in total.</p>
    </div>
  );
}
