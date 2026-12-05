export function PrivacyPolicyPage() {
  const sections = [
    {
      title: '1. No Personal Data Collection or Server Storage',
      body: 'Study Guide is a static educational website. It does not require registration, login, or user accounts, and it does not have a backend server or database. We do not collect, upload, or store your name, email address, or personal details on any server.',
    },
    {
      title: '2. Information Saved Locally on Your Device',
      body: 'To help you keep track of your own study progress, this website uses your web browser’s local storage (localStorage) on your device. It saves three things locally: which chapter notes you marked as completed, your best practice quiz scores, and which items you checked in the daily study checklist. This information never leaves your device, and you can delete it anytime by clearing your browser’s site data.',
    },
    {
      title: '3. Contact Form Behavior',
      body: 'The Contact page runs only inside your browser and does not send, upload, or save your form entries to any server, database, or email inbox. Anything you type into the Contact form stays only in temporary page memory and disappears when you refresh or leave the page.',
    },
    {
      title: '4. No Advertising, Tracking Cookies, or Analytics',
      body: 'Study Guide does not display advertisements, sell or share user data, or use analytics scripts or tracking cookies.',
    },
    {
      title: '5. External Font Files',
      body: 'This website loads its text fonts from Google Fonts when you open a page in your browser so the text is easy to read. No personal study progress or quiz answers are shared with that font request.',
    },
    {
      title: '6. Changes to This Policy',
      body: 'If new features are added in the future that change how data or browser storage works, this Privacy Policy will be updated to explain those changes clearly.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
        <header className="border-b border-slate-200 pb-6">
          <p className="text-sm font-medium text-blue-700">
            Privacy Policy &middot; Updated December 2026
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-1 tracking-tight text-balance">
            Your Privacy on Study Guide
          </h1>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            This page explains in plain, simple English what information Study Guide uses and how your privacy is protected.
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
