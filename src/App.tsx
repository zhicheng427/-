import { GlobalNav } from './components/GlobalNav';
import { Chapter01Hero } from './components/Chapter01Hero';
import { Chapter02Population } from './components/Chapter02Population';
import { Chapter03Voices } from './components/Chapter03Voices';
import { Chapter04Distance } from './components/Chapter04Distance';
import { Chapter05Proposals } from './components/Chapter05Proposals';
import { Chapter06Policies } from './components/Chapter06Policies';
import { Chapter07QuizAndExplorer } from './components/Chapter07QuizAndExplorer';
import { Chapter08Conclusion } from './components/Chapter08Conclusion';
import { Chapter09Methodology } from './components/Chapter09Methodology';
import { SiteFooter } from './components/SiteFooter';
import { BackToTop } from './components/BackToTop';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#202522]">
      <GlobalNav />
      <main>
        <Chapter01Hero />
        <Chapter02Population />
        <Chapter03Voices />
        <Chapter04Distance />
        <Chapter05Proposals />
        <Chapter06Policies />
        <Chapter07QuizAndExplorer />
        <Chapter08Conclusion />
        <Chapter09Methodology />
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
