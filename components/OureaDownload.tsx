'use client';

import { useEffect, useState } from 'react';
import { AndroidLogo, DownloadSimple, WindowsLogo } from '@phosphor-icons/react/dist/ssr';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { OUREA_WINDOWS as WIN } from '@/lib/ourea';
import { cn } from '@/lib/utils';

// English and Chinese on one page; /ourea/download?lang=zh opens it in Chinese.
type Lang = 'en' | 'zh';

const TEXT = {
  en: {
    title: 'Try Ourea on your own computer',
    lead: 'Install it and a sample restaurant is open: take orders, split a bill, try a payment. No sign up, and nothing is charged.',
    win: {
      text: 'For the computer at your counter, or the one at home.',
      meta: `Windows 10 or 11, 64-bit · Version ${WIN.version} · ${WIN.size}`,
      button: 'Download for Windows',
      other: 'You are not on a Windows computer now. Open this page there to download.',
    },
    android: {
      text: 'For an Android tablet, a SUNMI desktop POS or a WizarPOS terminal.',
      meta: 'Set up by us, with your own menu',
      button: 'Arrange a trial',
    },
    shots: [
      ['tables', 'See the whole room', 'Which tables are free, eating or ready to pay, for how long and how much.'],
      ['sell', 'Order from pictures', 'English and Chinese names, spice levels, extras and notes, then one tap to the kitchen.'],
      ['pay', 'Split without the math', 'The whole bill, evenly or by dish, with the tip chosen on the way.'],
    ],
    stepsTitle: 'Install it on Windows',
    steps: [
      ['Open the file', `Double-click Ourea-Setup-${WIN.version}.exe and choose Install.`],
      ['Let it run', 'If “Windows protected your PC” appears, make sure the file came from goldsky.ca, then choose “More info” and “Run anyway”.'],
      ['Enter the demo PIN', 'It is written on the sign in screen. Ourea opens in Chinese; a manager can switch it to English in Settings.'],
    ],
    why: 'Windows warns because the installer is not code signed yet, so it cannot tell who made it. Please do not run a copy from anywhere else. To check the file, its SHA-256 is:',
    nextTitle: 'Ready to use it in your store?',
    next: 'We load your menu, staff and tables, then connect and test your card terminal and printer with you before you open.',
    contact: 'Talk to our team',
  },
  zh: {
    title: '在您自己的电脑上试用 Ourea',
    lead: '装好就是一家样板餐馆“福满楼”：点菜、分单、收款，随便试。不用注册，也不会真的扣款。',
    win: {
      text: '装在收银台的电脑上，或家里的电脑上都行。',
      meta: `Windows 10 或 11（64 位） · ${WIN.version} 版 · ${WIN.size}`,
      button: '下载 Windows 版',
      other: '您现在用的不是 Windows 电脑，请到 Windows 电脑上打开本页下载。',
    },
    android: {
      text: '用在安卓平板、SUNMI 台式收银机或 WizarPOS 刷卡机上。',
      meta: '由我们帮您装好，放上您自己的菜单',
      button: '预约试用',
    },
    shots: [
      ['tables', '桌台一眼看清', '哪桌空着、哪桌在吃、哪桌要买单，坐了多久，多少钱。'],
      ['sell', '看图点菜', '中英文菜名，辣度、加料、备注直接点，一键送厨房。'],
      ['pay', '分单不用算', '整单、平摊、按菜分，小费一起选好。'],
    ],
    stepsTitle: '在 Windows 上安装',
    steps: [
      ['打开文件', `双击 Ourea-Setup-${WIN.version}.exe，点“安装”。`],
      ['允许运行', '如果出现“Windows 已保护你的电脑”，先确认文件是从 goldsky.ca 下载的，再点“更多信息”，然后点“仍要运行”。'],
      ['输入演示密码', '登录页上写着演示密码，输入就能进“福满楼”。'],
    ],
    why: 'Windows 会提醒，是因为安装包还没有代码签名，它认不出发布者。请不要运行从别处得到的安装包。想核对文件，SHA-256 是：',
    nextTitle: '准备在店里用？',
    next: '我们把您的菜单、员工和桌台设好，再和您一起接上刷卡机和打印机，测试好了才开店。',
    contact: '联系我们',
  },
} as const;

export function OureaDownload() {
  const [lang, setLang] = useState<Lang>('en');
  const [windows, setWindows] = useState(true);
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get('lang');
    if (asked === 'zh' || (asked !== 'en' && navigator.language.toLowerCase().startsWith('zh'))) setLang('zh');
    setWindows(/Windows/i.test(navigator.userAgent));
  }, []);
  const t = TEXT[lang];

  return (
    <div
      lang={lang === 'zh' ? 'zh-CN' : 'en'}
      // The heading faces have no Chinese; without this they fall back to a serif.
      className={cn(lang === 'zh' && '[&_h1]:font-sans [&_h1]:font-bold [&_h2]:font-sans [&_h2]:font-bold')}
    >
      <section aria-labelledby="download-title" className="px-4 pb-16 pt-28 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-content">
          <div className="flex flex-col-reverse items-start justify-between gap-6 md:flex-row">
            <h1 id="download-title" className="heading-1 max-w-[760px] text-balance">
              {t.title}
            </h1>
            <div className="flex shrink-0 rounded-lg border border-line p-1">
              {(['en', 'zh'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  lang={l === 'zh' ? 'zh-CN' : 'en'}
                  aria-pressed={lang === l}
                  onClick={() => setLang(l)}
                  className={cn(
                    'button-sm rounded-md px-4 py-2 transition-colors duration-300 ease-gs',
                    lang === l ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink',
                  )}
                >
                  {l === 'zh' ? '中文' : 'English'}
                </button>
              ))}
            </div>
          </div>
          <p className="body-2 mt-6 max-w-[680px] text-pretty text-ink-soft">{t.lead}</p>

          <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-[3fr_2fr]">
            <div className="flex flex-col rounded-2xl border border-line bg-panel p-6 md:p-8">
              <h2 className="heading-5 flex items-center gap-3">
                <WindowsLogo size={28} className="text-brand" /> Windows
              </h2>
              <p className="body-3 mt-4 text-ink-soft">{t.win.text}</p>
              <p className="body-6 mt-2 text-ink-soft">{t.win.meta}</p>
              <div className="mt-auto pt-8">
                <Button href={WIN.url}>
                  <DownloadSimple size={20} weight="bold" /> {t.win.button}
                </Button>
                {!windows && <p className="body-5 mt-4 text-ink">{t.win.other}</p>}
              </div>
            </div>
            <div className="flex flex-col rounded-2xl border border-line p-6 md:p-8">
              <h2 className="heading-5 flex items-center gap-3">
                <AndroidLogo size={28} className="text-brand" /> Android
              </h2>
              <p className="body-3 mt-4 text-ink-soft">{t.android.text}</p>
              <p className="body-6 mt-2 text-ink-soft">{t.android.meta}</p>
              <div className="mt-auto pt-8">
                <Button href="/ourea#talk" variant="secondary">
                  {t.android.button}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content space-y-16 md:space-y-24">
          {t.shots.map(([name, title, text], i) => (
            <ScrollReveal key={name}>
              <div className={cn('grid items-center gap-6 lg:gap-12', i % 2 ? 'lg:grid-cols-[1fr_2fr]' : 'lg:grid-cols-[2fr_1fr]')}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/ourea/win-${name}-${lang}.webp`}
                  alt={title}
                  width={1366}
                  height={768}
                  loading="lazy"
                  className={cn('h-auto w-full rounded-2xl border border-line', i % 2 && 'lg:order-2')}
                />
                <div>
                  <h2 className="heading-4 text-balance">{title}</h2>
                  <p className="body-3 mt-3 text-pretty text-ink-soft">{text}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="install-title" className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content">
          <h2 id="install-title" className="heading-3">
            {t.stepsTitle}
          </h2>
          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.steps.map(([title, text], i) => (
              <li key={i} className="border-t border-line-strong pt-4">
                <h3 className="title-2">
                  {i + 1}. {title}
                </h3>
                <p className="body-3 mt-2 text-pretty text-ink-soft">{text}</p>
              </li>
            ))}
          </ol>
          <p className="body-6 mt-10 max-w-[760px] text-pretty text-ink-soft">
            {t.why} <code className="break-all text-xs">{WIN.sha256}</code>
          </p>
        </div>
      </section>

      <section aria-labelledby="next-title" className="border-t border-line bg-paper-deep px-4 py-16 md:py-20">
        <div className="mx-auto flex max-w-content flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="next-title" className="heading-3 text-balance">
              {t.nextTitle}
            </h2>
            <p className="body-3 mt-4 max-w-[680px] text-pretty text-ink-soft">{t.next}</p>
          </div>
          <Button href="/contact">{t.contact}</Button>
        </div>
      </section>
    </div>
  );
}
