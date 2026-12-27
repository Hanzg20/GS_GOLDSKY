'use client';

import { useEffect, useState } from 'react';
import { AndroidLogo, ArrowDown, DownloadSimple, EnvelopeSimple, Moped, WindowsLogo } from '@phosphor-icons/react/dist/ssr';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { OUREA_ANDROID as APK, OUREA_WINDOWS as WIN } from '@/lib/ourea';
import { cn } from '@/lib/utils';

// English and Chinese on one page; /ourea/download?lang=zh opens it in Chinese.
type Lang = 'en' | 'zh';

const TEXT = {
  en: {
    title: 'Try Ourea on your own computer or tablet',
    lead: 'Install it and a sample restaurant is open: take orders, split a bill, take a web order, run the kitchen screen. Email us for the PIN; nothing is charged.',
    win: {
      text: 'For the computer at your counter, or the one at home.',
      meta: `Windows 10 or 11, 64-bit · Version ${WIN.version} · ${WIN.size}`,
      button: 'Download for Windows',
      alt: 'Ourea on Windows: the sign in page of the sample restaurant, with dishes, the time and a steel key pad',
      pin: 'Email us for the PIN',
      subject: 'Ourea trial PIN',
      body: 'Restaurant name:\nCity:\nPhone:\nNumber of tables:\n',
      other: 'You are not on a Windows computer now. Open this page there to download.',
    },
    android: {
      text: 'For an Android tablet held sideways.',
      meta: `Android 7.1 or later · Version ${APK.version} · ${APK.size}`,
      button: 'Download for Android',
      alt: 'Ourea on an Android tablet: the order of table 2 and the menu in pictures',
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
      ['journal', 'Write it down', 'Notes for the next shift, to-dos, opening and closing checklists, and what you spent.'],
      ['beaver', 'Ask Beaver', 'Our assistant tells you how the day is going. In the trial it knows today’s sales; with your own store, much more.'],
      ['dark', 'A dark look', 'Easier on the eyes in a dim room. On Windows choose Settings, then Look; on Android, Settings, then UI theme.'],
    ],
    storeTitle: 'Your guests order. Ourea gets it.',
    storeText: 'The app you download here is the counter. Guests install nothing: they scan or open a link, and the order appears on Ourea.',
    ways: [
      ['scan', 'At the table: scan the QR code', 'Each table has its own code. Guests read the menu in English, French, Chinese or Arabic, and tell Beaver what they want.'],
      ['online', 'At home: your own ordering page', 'Pickup or delivery, paid online before you cook. The page carries your name.'],
    ],
    uber: ['Uber Eats', 'Connected once Uber approves your store', 'Uber Eats orders come into the same screen: accept them there, and the kitchen gets the ticket. No second tablet to watch.'],
    lands: ['desk', 'All of it on one screen', 'Each order is a note with the time left. Accept it, and the guest’s phone says it is being made.'],
    kitchen: ['kitchen', 'Then on to the kitchen', 'Tickets on a board instead of paper. Cooks cross off a line, and the counter sees when food is ready.'],
    demo: {
      title: 'Order as a guest, now',
      text: 'This is the real ordering page, for our sample restaurant. Point your phone at the code, talk to Beaver and fill a cart. No food is made, so please stop before paying.',
      button: 'Open the ordering page',
      alt: 'QR code that opens the sample restaurant’s ordering page',
      note: 'Orders from this page do not reach the trial app. To see your own order come in, tap Order from your phone in the trial (Android 1.0.3, Windows 0.9.6 or later). Once your store is connected, real orders arrive by themselves.',
    },
    made: 'Names, orders and amounts in these pictures are made up.',
    faqTitle: 'Good to know',
    faq: [
      ['Does the trial need the internet?', 'To download it, to get newer versions and for Order from your phone. The rest of the sample restaurant runs without it.'],
      ['Where does what I enter go?', 'Nowhere: the trial’s orders and settings stay on your computer or tablet. The one exception is Order from your phone. If you use it, the order you send from the phone passes through our server and is deleted within about a day.'],
      ['How do I start over?', 'On Windows, sign in as the manager and choose Settings, then Reset sample sales. On Android, tap Leave the trial at the top and open Ourea again.'],
      ['Can I print or use a card terminal?', 'Receipts and kitchen tickets appear on screen in the trial. We connect your printer and card terminal when your store is set up.'],
      ['What needs my own store?', 'Real card payments, Uber Eats, customers ordering from their phones, and Beaver, the assistant, answering more than today’s sales. We show you these when you talk to us.'],
      ['How do I remove it?', 'In Windows, open Settings, then Apps, and uninstall Ourea. It tells you which folder still holds the trial’s data, so you can delete that too. On Android, uninstall it like any other app; its data goes with it.'],
      ['Do I install something else for my store?', 'No. Once we have set your store up, the same program connects to it: from Settings on Windows; on Android, leave the trial and choose Connect my store.'],
    ],
    stepsTitle: 'Install it on Windows',
    steps: [
      ['Open the file', `Double-click Ourea-Setup-${WIN.version}.exe and choose Install.`],
      ['Let it run', 'If “Windows protected your PC” appears, make sure the file came from goldsky.ca, then choose “More info” and “Run anyway”.'],
      ['Sign in with your PIN', 'Email info@goldsky.ca with your restaurant’s name and city, and we send you the PIN. Choose 中文 or English at the top right of the sign in page.'],
    ],
    aStepsTitle: 'Install it on Android',
    aSteps: [
      ['Open the file', `When the download is done, open Ourea-${APK.version}.apk from the notification or the Downloads folder.`],
      ['Allow this one install', 'Android asks because the file does not come from an app store. Make sure you got it from goldsky.ca, then allow your browser to install it. You can turn that off again afterwards.'],
      ['Choose Try the sample restaurant', 'Then sign in with the PIN we emailed you; it is the same one as on Windows. “Connect my store” is for stores we have set up.'],
    ],
    aWhy: 'The Android version does not update itself yet: come back here for a newer one. To check the file, its SHA-256 is:',
    why: 'Windows warns because the installer is not code signed yet, so it cannot tell who made it. Please do not run a copy from anywhere else. To check the file, its SHA-256 is:',
    nextTitle: 'Ready to use it in your store?',
    next: 'We load your menu, staff and tables, then connect and test your card terminal and printer with you before you open.',
    contact: 'Talk to our team',
  },
  zh: {
    title: '在您自己的电脑或平板上试用 Ourea',
    lead: '装好就是一家样板餐馆“福满楼”：点菜、分单、收款、接网单、看厨房屏，随便试。登录密码请发邮件索取，不会真的扣款。',
    win: {
      text: '装在收银台的电脑上，或家里的电脑上都行。',
      meta: `Windows 10 或 11（64 位） · ${WIN.version} 版 · ${WIN.size}`,
      button: '下载 Windows 版',
      alt: 'Windows 上的 Ourea：样板餐馆的登录页，有菜品照片、时间和钢面键盘',
      pin: '发邮件索取试用密码',
      subject: '索取 Ourea 试用密码',
      body: '餐馆名称：\n所在城市：\n电话：\n大概几张桌子：\n',
      other: '您现在用的不是 Windows 电脑，请到 Windows 电脑上打开本页下载。',
    },
    android: {
      text: '装在安卓平板上，横着用。',
      meta: `Android 7.1 或更新 · ${APK.version} 版 · ${APK.size}`,
      button: '下载安卓版',
      alt: '安卓平板上的 Ourea：2 桌的订单和看图点菜',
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
      ['journal', '手账', '给下一班留的话、待办、开店和打烊的检查表、买东西花的钱，都记在这里。'],
      ['beaver', '问问小海狸', '今天生意怎么样，问它就行。试用版里它只知道今天的生意，连上您的门店后能答的更多。'],
      ['dark', '深色外观', '店里灯光暗时不刺眼。Windows 在“设置”的“外观”里选，安卓在“设置”的界面主题里选。'],
    ],
    storeTitle: '客人下单，Ourea 接单',
    storeText: '您在这里下载的，是收银台用的 Ourea。客人什么都不用装：扫码或打开链接就能点，订单会出现在 Ourea 上。',
    ways: [
      ['scan', '在店里：扫桌上的二维码', '每张桌子有自己的码。菜单有中、英、法、阿拉伯四种语言，想吃什么跟小海狸说一句就行。'],
      ['online', '在家里：您自己的点餐页', '自取或外送，先在网上付好钱，您再开火。页面上是您自己的店名。'],
    ],
    uber: ['Uber Eats', 'Uber 批准您的门店后接通', 'Uber Eats 的单也进同一个屏幕，在这里接单，厨房就出单，不用再多看一台平板。'],
    lands: ['desk', '全部进到同一个屏幕', '每张单是一张便签，写着还剩多少时间。您一接单，客人的手机上就显示正在做。'],
    kitchen: ['kitchen', '再送到厨房', '厨房单贴在板上，不用纸。做好一道划一道，整单做好前台会看到提醒。'],
    demo: {
      title: '现在就当一回客人',
      text: '这是真的点餐页，店是我们的样板餐馆“福满楼”。用手机扫一扫，跟小海狸说说话，把菜加进购物车。店里不会真的出餐，请不要付款。',
      button: '打开点餐页',
      alt: '二维码：打开样板餐馆的点餐页',
      note: '这个页面下的单不会进试用版。想看自己下的单进来，请在试用版里点“用手机点一单”（安卓 1.0.3、Windows 0.9.6 或更新的版本）。连上您自己的门店后，真的订单会自动进来。',
    },
    made: '图中的人名、订单和金额都是虚构的。',
    faqTitle: '您可能想问',
    faq: [
      ['试用要联网吗？', '下载、更新和“用手机点一单”要联网，“福满楼”的其他功能不联网也能用。'],
      ['我录入的内容会传到哪里？', '哪里都不传，试用的订单和设置只留在您的电脑或平板上。只有一个例外：您点了“用手机点一单”，手机下的那张单会经过我们的服务器送过来，大约一天后自动删除。'],
      ['想从头再来怎么办？', 'Windows：用经理密码登录，在“设置”里点“重置示例数据”。安卓：点顶上的“退出试用”，再打开 Ourea。'],
      ['试用时能打印、能刷卡吗？', '试用时小票和厨房单显示在屏幕上。打印机和刷卡机等您开店时，由我们帮您接。'],
      ['哪些要连上自己的门店才有？', '真的刷卡、Uber Eats、客人用自己的手机点单，还有小海狸回答今天生意以外的问题。您联系我们时，我们演示给您看。'],
      ['怎么删掉？', '在 Windows 的“设置”里打开“应用”，卸载 Ourea。卸载后会告诉您试用数据还在哪个文件夹，不要了可以一起删。安卓版和别的应用一样卸载，数据会一起删掉。'],
      ['正式开店要另装一个吗？', '不用。我们把您的门店开通后，同一个程序就能连：Windows 在“设置”里连接，安卓先退出试用，再选“连接我的门店”。'],
    ],
    stepsTitle: '在 Windows 上安装',
    steps: [
      ['打开文件', `双击 Ourea-Setup-${WIN.version}.exe，点“安装”。`],
      ['允许运行', '如果出现“Windows 已保护你的电脑”，先确认文件是从 goldsky.ca 下载的，再点“更多信息”，然后点“仍要运行”。'],
      ['输入试用密码', '发邮件到 info@goldsky.ca，写上餐馆名称和所在城市，我们把密码发给您，输入就能进“福满楼”。登录页右上角可以换成英文。'],
    ],
    aStepsTitle: '在安卓平板上安装',
    aSteps: [
      ['打开文件', `下载完成后，从通知栏或“下载”文件夹打开 Ourea-${APK.version}.apk。`],
      ['允许这次安装', '安卓会询问，因为文件不是从应用商店来的。先确认是从 goldsky.ca 下载的，再允许浏览器安装。装好后可以把这个权限关掉。'],
      ['选“试用样板餐馆”', '再输入我们发给您的密码，和 Windows 版是同一个。“连接我的门店”给已经开通的门店用。'],
    ],
    aWhy: '安卓版还不会自动更新，要新版请再来本页下载。想核对文件，SHA-256 是：',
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

/** Where a guest's order comes from and where it lands: phones, the counter, the kitchen. */
function Orders({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <section aria-labelledby="store-title" className="border-t border-line px-4 py-16 md:py-24">
      <div className="mx-auto max-w-content">
        <h2 id="store-title" className="heading-3 text-balance">
          {t.storeTitle}
        </h2>
        <p className="body-3 mt-4 max-w-[680px] text-pretty text-ink-soft">{t.storeText}</p>

        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.ways.map(([name, title, text]) => (
            <li key={name} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-panel px-6 pt-6">
              <h3 className="title-2 text-balance">{title}</h3>
              <p className="body-3 mt-2 text-pretty text-ink-soft">{text}</p>
              <div className="mx-auto mt-auto h-[340px] w-full max-w-[240px] overflow-hidden pt-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/ourea/order-${name}-${lang}.webp`}
                  alt={title}
                  width={585}
                  height={1266}
                  loading="lazy"
                  className="h-auto w-full rounded-t-3xl border border-b-0 border-line"
                />
              </div>
            </li>
          ))}
          <li className="flex flex-col rounded-2xl border border-dashed border-line p-6">
            <h3 className="title-2">{t.uber[0]}</h3>
            <p className="body-3 mt-2 text-pretty text-ink-soft">{t.uber[2]}</p>
            <div className="flex flex-1 flex-col items-center justify-center gap-4 py-10 text-ink-soft">
              <Moped size={72} aria-hidden />
              <span className="button-sm rounded-2xl border border-line px-4 py-2 text-center">{t.uber[1]}</span>
            </div>
          </li>
        </ul>

        <ArrowDown size={40} className="mx-auto my-6 text-brand" aria-hidden />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr]">
          {[t.lands, t.kitchen].map(([name, title, text]) => (
            <div key={name} className="flex flex-col">
              <Shot name={name} lang={lang} alt={title} />
              <h3 className="title-2 mt-5 text-balance">{title}</h3>
              <p className="body-3 mt-2 text-pretty text-ink-soft">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start gap-6 rounded-2xl border border-line bg-paper-deep p-6 md:flex-row md:items-center md:gap-10 md:p-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/ourea/order-demo-qr.png" alt={t.demo.alt} width={330} height={330} className="hidden h-44 w-44 shrink-0 rounded-xl md:block" />
          <div>
            <h3 className="heading-5 text-balance">{t.demo.title}</h3>
            <p className="body-3 mt-3 max-w-[680px] text-pretty text-ink-soft">{t.demo.text}</p>
            <div className="mt-5">
              <Button href="https://scan-order.si-sky.com/?s=ourea">{t.demo.button}</Button>
            </div>
            <p className="body-5 mt-5 max-w-[680px] text-pretty text-ink">{t.demo.note}</p>
          </div>
        </div>
      </div>
    </section>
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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/ourea/win-login-${lang}.webp`}
                alt={t.win.alt}
                width={1366}
                height={768}
                className="mt-6 h-auto w-full rounded-xl border border-line"
              />
              <div className="mt-auto pt-8">
                <div className="flex flex-wrap gap-3">
                  <Button href={WIN.url}>
                    <DownloadSimple size={20} weight="bold" /> {t.win.button}
                  </Button>
                  <Button
                    href={`mailto:info@goldsky.ca?subject=${encodeURIComponent(t.win.subject)}&body=${encodeURIComponent(t.win.body)}`}
                    variant="secondary"
                  >
                    <EnvelopeSimple size={20} /> {t.win.pin}
                  </Button>
                </div>
                {!windows && <p className="body-5 mt-4 text-ink">{t.win.other}</p>}
              </div>
            </div>
            <div className="flex flex-col rounded-2xl border border-line p-6 md:p-8">
              <h2 className="heading-5 flex items-center gap-3">
                <AndroidLogo size={28} className="text-brand" /> Android
              </h2>
              <p className="body-3 mt-4 text-ink-soft">{t.android.text}</p>
              <p className="body-6 mt-2 text-ink-soft">{t.android.meta}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/ourea/android-${lang}.webp`}
                alt={t.android.alt}
                width={1366}
                height={676}
                className="mt-6 h-auto w-full rounded-xl border border-line"
              />
              <div className="mt-auto pt-8">
                <Button href={APK.url} variant="secondary">
                  <DownloadSimple size={20} weight="bold" /> {t.android.button}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Orders lang={lang} />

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

      <p className="body-6 mx-auto max-w-content px-4 pb-16 text-ink-soft">{t.made}</p>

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
          <h2 className="heading-3 mt-16 md:mt-24">
            {t.aStepsTitle}
          </h2>
          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.aSteps.map(([title, text], i) => (
              <li key={i} className="border-t border-line-strong pt-4">
                <h3 className="title-2">
                  {i + 1}. {title}
                </h3>
                <p className="body-3 mt-2 text-pretty text-ink-soft">{text}</p>
              </li>
            ))}
          </ol>
          <p className="body-6 mt-10 max-w-[760px] text-pretty text-ink-soft">
            {t.aWhy} <code className="break-all text-xs">{APK.sha256}</code>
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
