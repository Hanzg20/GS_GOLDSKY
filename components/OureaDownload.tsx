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
    shotsTitle: 'Five minutes in the sample restaurant',
    shots: [
      ['tables', 'Open table 12', 'The room shows which tables are free, eating or ready to pay. Tap table 12 to see its order, how long the guests have been there and what they owe.'],
      ['sell', 'Add a dish', 'Tap a picture and it is on the order. Dishes have English and Chinese names; the search box finds them by either. One tap sends the round to the kitchen.'],
      ['pay', 'Split the bill and take a payment', 'Choose Split evenly for four guests, or By item when each pays for their own. Pick a tip, then Charge: a made up card terminal plays the rest.'],
    ],
    moreTitle: 'Then have a look around',
    more: [
      ['options', 'Extras and notes', 'Tap Braised Beef Noodles: extra noodles, extra beef, no cilantro, or a note for the kitchen.'],
      ['cash', 'Count the change', 'Tap the bills the guest hands you. Ourea shows the change, piece by piece, rounded to the nickel.'],
      ['guest', 'What the guest sees', 'A second window faces the customer with the bill, the tip and the change. Put it on a second monitor if you have one.'],
      ['orders', 'Find a sale, give a refund', 'Every paid order of the day, and the same day last week. Refund all of it or only some dishes.'],
      ['floor', 'Lay out your own room', 'Sign in as the manager, then drag the tables, change their shape, turn them and add the bar.'],
      ['today', 'How the day is going', 'Sales by the hour, how people paid, tips, and the dishes that sell best.'],
    ],
    storeTitle: 'With your own store connected',
    storeText: 'These need your store’s account, so they are not in the trial. We show them to you when you talk to us.',
    store: [
      ['desk', 'Every order in one place', 'QR orders from the tables, your online orders, Uber Eats and phone orders arrive as notes, each with the time left.'],
      ['kitchen', 'A screen for the kitchen', 'Tickets on a board instead of paper. Cooks cross off a line, late orders are stamped, and the counter hears when food is ready.'],
    ],
    made: 'Names, orders and amounts in these pictures are made up.',
    faqTitle: 'Good to know',
    faq: [
      ['Does the trial need the internet?', 'Only to download it and to get newer versions. The sample restaurant itself runs without it.'],
      ['Where does what I enter go?', 'Nowhere. The trial’s orders and settings stay on your computer.'],
      ['How do I start over?', 'Sign in as the manager and choose Settings, then Reset sample sales.'],
      ['Can I print or use a card terminal?', 'Receipts and kitchen tickets appear on screen in the trial. We connect your printer and card terminal when your store is set up.'],
      ['How do I remove it?', 'In Windows, open Settings, then Apps, and uninstall Ourea. It tells you which folder still holds the trial’s data, so you can delete that too.'],
      ['Do I install something else for my store?', 'No. The same program connects to your store from its Settings, once we have set your store up.'],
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
    shotsTitle: '五分钟，在“福满楼”走一遍',
    shots: [
      ['tables', '打开 12 桌', '桌台图上看得出哪桌空着、哪桌在吃、哪桌要买单。点 12 桌，看它点了什么、坐了多久、该付多少。'],
      ['sell', '加一道菜', '点图片就加进订单。菜有中英文名，搜哪个都找得到。这一轮点完，一键送厨房。'],
      ['pay', '分单，收款', '四位客人选“平摊”，各付各的选“按菜”。选好小费再点刷卡，后面由一台假的刷卡机演示。'],
    ],
    moreTitle: '再随便看看',
    more: [
      ['options', '加料和备注', '点“红烧牛肉面”：加面、加牛肉、不要香菜，也可以给厨房写一句备注。'],
      ['cash', '找零不用算', '客人给了什么钞票就点什么，Ourea 算好找零，几张几枚都列出来，按加拿大规矩进到 5 分。'],
      ['guest', '客人看到的画面', '另有一个窗口给客人看账单、小费和找零。有第二台显示器就放过去。客屏目前是英文。'],
      ['orders', '查一单，退个款', '当天付过的单都在这里，也能翻到上周同一天。可以整单退，也可以只退几道菜。'],
      ['floor', '摆出您自己的店', '用经理密码登录，拖动桌子、换形状、转角度，再加上吧台。'],
      ['today', '今天生意怎么样', '每小时卖了多少、客人怎么付的、小费多少、哪道菜最好卖。'],
    ],
    storeTitle: '连上您的门店以后',
    storeText: '下面这些要用到您门店的账号，所以试用版里没有。您联系我们时，我们演示给您看。',
    store: [
      ['desk', '各处来的单，一处接', '桌上扫码、自家网站、Uber Eats 和电话订单，都变成一张张便签，还剩多少时间一眼看到。'],
      ['kitchen', '厨房屏', '厨房单贴在板上，不用纸。做好一道划一道，超时的盖上红章，整单做好前台会收到提醒。'],
    ],
    made: '图中的人名、订单和金额都是虚构的。',
    faqTitle: '您可能想问',
    faq: [
      ['试用要联网吗？', '下载和更新时要联网，“福满楼”本身不联网也能用。'],
      ['我录入的内容会传到哪里？', '哪里都不传。试用的订单和设置只留在您的电脑上。'],
      ['想从头再来怎么办？', '用经理密码登录，在“设置”里点“重置示例数据”。'],
      ['试用时能打印、能刷卡吗？', '试用时小票和厨房单显示在屏幕上。打印机和刷卡机等您开店时，由我们帮您接。'],
      ['怎么删掉？', '在 Windows 的“设置”里打开“应用”，卸载 Ourea。卸载后会告诉您试用数据还在哪个文件夹，不要了可以一起删。'],
      ['正式开店要另装一个吗？', '不用。我们把您的门店开通后，在同一个程序的“设置”里连接就行。'],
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

type Item = readonly [name: string, title: string, text: string];

/** The customer's screen is in English only: one picture for both languages. */
function Shot({ name, lang, alt, className }: { name: string; lang: Lang; alt: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/ourea/win-${name === 'guest' ? name : `${name}-${lang}`}.webp`}
      alt={alt}
      width={1366}
      height={768}
      loading="lazy"
      className={cn('h-auto w-full rounded-2xl border border-line', className)}
    />
  );
}

function Cards({ items, lang, className }: { items: readonly Item[]; lang: Lang; className?: string }) {
  return (
    <ul className={cn('mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2', className)}>
      {items.map(([name, title, text]) => (
        <li key={name}>
          <Shot name={name} lang={lang} alt={title} />
          <h3 className="title-2 mt-5 text-balance">{title}</h3>
          <p className="body-3 mt-2 text-pretty text-ink-soft">{text}</p>
        </li>
      ))}
    </ul>
  );
}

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
      className={cn(lang === 'zh' && '[&_h1]:font-sans [&_h1]:font-bold [&_h2]:font-sans [&_h2]:font-bold [&_h3]:font-sans [&_h3]:font-bold')}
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

      <section aria-labelledby="walk-title" className="border-y border-line bg-paper-deep px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content">
          <h2 id="walk-title" className="heading-3 text-balance">
            {t.shotsTitle}
          </h2>
          <ol className="mt-10 space-y-16 md:mt-14 md:space-y-24">
            {t.shots.map(([name, title, text], i) => (
              <li key={name}>
                <ScrollReveal>
                  <div className={cn('grid items-center gap-6 lg:gap-12', i % 2 ? 'lg:grid-cols-[1fr_2fr]' : 'lg:grid-cols-[2fr_1fr]')}>
                    <Shot name={name} lang={lang} alt={title} className={i % 2 ? 'lg:order-2' : undefined} />
                    <div>
                      <h3 className="heading-5 text-balance">
                        {i + 1}. {title}
                      </h3>
                      <p className="body-3 mt-3 text-pretty text-ink-soft">{text}</p>
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="more-title" className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content">
          <h2 id="more-title" className="heading-3 text-balance">
            {t.moreTitle}
          </h2>
          <Cards items={t.more} lang={lang} className="lg:grid-cols-3" />
        </div>
      </section>

      <section aria-labelledby="store-title" className="border-y border-line bg-paper-deep px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content">
          <h2 id="store-title" className="heading-3 text-balance">
            {t.storeTitle}
          </h2>
          <p className="body-3 mt-4 max-w-[680px] text-pretty text-ink-soft">{t.storeText}</p>
          <Cards items={t.store} lang={lang} />
          <p className="body-6 mt-10 text-ink-soft">{t.made}</p>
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

      <section aria-labelledby="faq-title" className="border-t border-line px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content">
          <h2 id="faq-title" className="heading-3">
            {t.faqTitle}
          </h2>
          <dl className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
            {t.faq.map(([q, a]) => (
              <div key={q} className="border-t border-line-strong pt-4">
                <dt className="title-2">{q}</dt>
                <dd className="body-3 mt-2 text-pretty text-ink-soft">{a}</dd>
              </div>
            ))}
          </dl>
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
