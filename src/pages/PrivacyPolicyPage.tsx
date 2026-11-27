export function PrivacyPolicyPage() {
  const sections = [
    {
      title: '1. Information We Store Locally',
      body: 'Study Guide works directly in your browser without requiring student registration or logins. When you mark a chapter as complete, save a practice quiz score, or check off items in the daily study checklist, that progress is saved only in your device’s local browser storage (localStorage). We do not upload your study scores to external servers.',
    },
    {
      title: '2. Contact Form Submissions',
      body: 'If you choose to submit a question or topic request through our Contact page, the name, email address, class level, and message you enter are used solely to read and respond to your inquiry. Please avoid sharing sensitive personal details such as home addresses or phone numbers in the message box.',
    },
    {
      title: '3. Zero Third-Party Advertising or Trackers',
      body: 'Study Guide is built as a calm, distraction-free learning space for Class 6 to 10 students. We do not display third-party behavioral advertisements, sell student data, or embed cross-site advertising trackers.',
    },
    {
      title: '4. Student & Minor Safety',
      body: 'Because this website serves middle and high school learners, no public user profiles, comment sections, or direct peer messaging exist on the platform. Parents and guardians can clear all saved browser progress at any time by clearing site data in their web browser settings.',
    },
    {
      title: '5. Policy Updates & Contact',
      body: 'If we introduce new study tools that change how data is handled, this Privacy Policy will be updated with clear plain-language explanations and a revised effective date. For any privacy questions, contact hello@studyguide.edu.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
        <header className="border-b border-slate-200 pb-6">
          <p className="text-sm font-medium text-blue-700">
            Privacy Policy &middot; Updated November 2026
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-1 tracking-tight text-balance">
            Your Privacy on Study Guide
          </h1>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            This policy explains in plain language how Study Guide handles browser storage, contact inquiries, and student safety.
          </p>
        </header>

        <div className="space-y-6">
          {sections.map((section) => (
            <section key={section.title} className="space-y-2">
              <h2 className="font-display text-xl font-bold text-slate-900">
                {section.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
