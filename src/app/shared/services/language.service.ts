import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AppLanguage = 'fa' | 'en';

type TranslationSet = Record<string, string>;

const translations: Record<AppLanguage, TranslationSet> = {
  fa: {
    'nav.menu': 'باز کردن منو',
    'nav.home': 'خانه',
    'nav.signup': 'ثبت‌نام',
    'nav.login': 'ورود',
    'nav.workouts': 'تمرینات',
    'nav.logout': 'خروج از حساب',
    'nav.lightMode': 'فعال‌کردن حالت روشن',
    'nav.darkMode': 'فعال‌کردن حالت تاریک',
    'nav.switchToEnglish': 'تغییر زبان به انگلیسی',
    'nav.switchToPersian': 'تغییر زبان به فارسی',
    'home.eyebrow': 'وقتشِ برای خودت وقت بذاری',
    'home.title': 'قوی‌تر شو،',
    'home.titleAccent': 'قدم‌به‌قدم.',
    'home.description': 'برای شروع لازم نیست همه‌چیز رو بدونی. یک تمرین انتخاب کن، انجامش بده و مسیرت رو جلسه‌به‌جلسه ادامه بده.',
    'home.start': 'شروع تمرین',
    'home.login': 'ورود به حساب',
    'home.journeyEyebrow': 'ساده، کاربردی، برای تو',
    'home.journeyTitle': 'هر جلسه، یک قدم جلوتر',
    'home.journeyDescription': 'همه‌چیز برای این‌که راحت شروع کنی و مسیرت رو ادامه بدی.',
    'home.step1.title': 'تمرینت رو انتخاب کن',
    'home.step1.description': 'حرکت‌های موجود رو ببین و جلسه‌ای متناسب با حال و توان امروزت شروع کن.',
    'home.step2.title': 'با تمرکز ادامه بده',
    'home.step2.description': 'حین تمرین روی حرکتت تمرکز کن؛ لازم نیست همه‌چیز رو از روز اول بلد باشی.',
    'home.step3.title': 'مسیرت رو مرور کن',
    'home.step3.description': 'جلسه‌های قبلیت رو ببین و به خودت یادآوری کن که تا کجا اومدی.',
    'auth.brand': 'تمرین، با برنامه',
    'auth.login.kicker': 'هر جلسه، یک شروع تازه',
    'auth.login.visualTitle': 'قوی‌تر شدن،',
    'auth.login.visualAccent': 'از همین‌جا.',
    'auth.login.visualDescription': 'به برنامه‌ات برگرد و قدم بعدی مسیرت را با انگیزه بردار.',
    'auth.signup.kicker': 'شروعی که برای خودته',
    'auth.signup.visualTitle': 'شروع تو،',
    'auth.signup.visualAccent': 'همین‌جاست.',
    'auth.signup.visualDescription': 'یک حساب بساز، برنامه‌ات را دنبال کن و پیشرفتت را ببین.',
    'auth.remember': 'یادت باشه',
    'auth.consistency': 'پیوستگی، از کمال مهم‌تره.',
    'auth.today': 'از همین امروز',
    'auth.oneStep': 'فقط یک قدم با شروع فاصله داری.',
    'auth.footer': 'مسیرت را با ریتم خودت ادامه بده',
    'auth.login.eyebrow': 'حساب کاربری',
    'auth.login.title': 'خوش برگشتی',
    'auth.login.description': 'برای ادامه مسیر، وارد حساب کاربری‌ات شو.',
    'auth.signup.eyebrow': 'شروع مسیر',
    'auth.signup.title': 'حساب تازه بساز',
    'auth.signup.description': 'چند قدم کوتاه تا شروع برنامه‌ی تمرینی‌ات.',
    'auth.email': 'ایمیل',
    'auth.password': 'رمز عبور',
    'auth.passwordHint': 'رمز عبور حداقل باید شش کاراکتر داشته باشد.',
    'auth.emailInvalid': 'لطفاً یک ایمیل معتبر وارد کنید.',
    'auth.emailRequired': 'ایمیل الزامی است و نباید خالی باشد.',
    'auth.birthDate': 'تاریخ تولد',
    'auth.selectDate': 'انتخاب تاریخ',
    'auth.selectBirthDate': 'انتخاب تاریخ تولد',
    'auth.terms': 'شرایط و ضوابط را می‌پذیرم',
    'auth.signIn': 'ورود به حساب',
    'auth.signUp': 'ثبت‌نام',
    'auth.noAccount': 'هنوز حساب کاربری نداری؟',
    'auth.createAccount': 'ثبت‌نام کن',
    'auth.hasAccount': 'قبلاً ثبت‌نام کردی؟',
    'auth.logIn': 'وارد شو',
    'training.newTab': 'تمرین جدید',
    'training.historyTab': 'تمرینات قبلی',
    'training.today': 'جلسه امروز',
    'training.move': 'حرکت کن،',
    'training.moveAccent': 'قدرتمندتر شو.',
    'training.ready': 'آماده برای شروع',
    'training.chooseKicker': 'انتخاب تمرین',
    'training.chooseTitle': 'چه تمرینی می‌خواهی انجام دهی؟',
    'training.stepOne': 'مرحله اول',
    'training.stepNumber': '۰۱',
    'training.startArrow': 'arrow_back',
    'training.loading': 'در حال آماده‌سازی تمرین‌ها',
    'training.exercise': 'ورزش موردنظر',
    'training.selectExercise': 'یک تمرین انتخاب کنید',
    'training.exerciseRequired': 'انتخاب ورزش الزامی است.',
    'training.selected': 'تمرین انتخاب‌شده',
    'training.choosePrompt': 'برای شروع آماده‌ای؟',
    'training.chooseFromList': 'یک ورزش را از لیست بالا انتخاب کنید',
    'training.duration': 'مدت زمان',
    'training.seconds': 'ثانیه',
    'training.energy': 'انرژی',
    'training.calories': 'کالری',
    'training.start': 'شروع تمرین',
    'training.saveFailed': 'ثبت تمرین ناموفق بود؛ اتصال را بررسی کن و دوباره تلاش کن.',
    'training.live': 'در حال انجام',
    'training.active': 'تمرین فعال',
    'training.progress': 'درصد پیشرفت',
    'training.selectedExercise': 'تمرین انتخاب‌شده',
    'training.keepGoing': 'ادامه بده؛ فقط همین قدم باقی مانده.',
    'training.stop': 'توقف تمرین',
    'training.stopQuestion': 'آیا از توقف تمرین اطمینان دارید؟',
    'training.completedSoFar': 'شما تا این لحظه {value}% از تمرینتان را انجام داده‌اید',
    'common.yes': 'بله',
    'common.no': 'خیر',
    'history.kicker': 'دفتر تمرین‌ها',
    'history.title': 'پیشرفت شما',
    'history.sessions': 'جلسه ثبت‌شده',
    'history.searchLabel': 'جستجو در تمرین‌ها',
    'history.searchPlaceholder': 'نام تمرین یا وضعیت',
    'history.name': 'عنوان',
    'history.duration': 'مدت',
    'history.calories': 'کالری',
    'history.date': 'تاریخ',
    'history.state': 'وضعیت',
    'history.noData': 'داده‌ای مطابق فیلتر «{value}» پیدا نشد',
    'history.loadFailed': 'بارگذاری تاریخچه تمرین‌ها ناموفق بود.',
    'history.choosePage': 'انتخاب صفحه',
    'paginator.itemsPerPage': 'مورد در هر صفحه',
    'paginator.next': 'صفحه بعد',
    'paginator.previous': 'صفحه قبل',
    'paginator.first': 'صفحه اول',
    'paginator.last': 'صفحه آخر',
    'paginator.of': 'از',
    'state.canceled': 'لغو شده',
    'state.completed': 'تکمیل شده',
  },
  en: {
    'nav.menu': 'Open navigation menu',
    'nav.home': 'Home',
    'nav.signup': 'Sign up',
    'nav.login': 'Log in',
    'nav.workouts': 'Workouts',
    'nav.logout': 'Log out',
    'nav.lightMode': 'Enable light mode',
    'nav.darkMode': 'Enable dark mode',
    'nav.switchToEnglish': 'Switch language to English',
    'nav.switchToPersian': 'Switch language to Persian',
    'home.eyebrow': 'Make time for yourself',
    'home.title': 'Get stronger,',
    'home.titleAccent': 'one step at a time.',
    'home.description': 'You do not need to know everything to begin. Choose a workout, do it, and keep moving forward session by session.',
    'home.start': 'Start training',
    'home.login': 'Log in',
    'home.journeyEyebrow': 'Simple, useful, for you',
    'home.journeyTitle': 'Every session, one step ahead',
    'home.journeyDescription': 'Everything you need to start comfortably and keep going.',
    'home.step1.title': 'Choose your workout',
    'home.step1.description': 'Browse the available movements and start a session that suits your energy today.',
    'home.step2.title': 'Stay focused',
    'home.step2.description': 'Focus on your movement while you train; you do not have to know everything on day one.',
    'home.step3.title': 'Review your journey',
    'home.step3.description': 'Look back at previous sessions and remind yourself how far you have come.',
    'auth.brand': 'Training, with a plan',
    'auth.login.kicker': 'Every session, a fresh start',
    'auth.login.visualTitle': 'Get stronger,',
    'auth.login.visualAccent': 'starting here.',
    'auth.login.visualDescription': 'Return to your plan and take the next step with confidence.',
    'auth.signup.kicker': 'A start made for you',
    'auth.signup.visualTitle': 'Your start',
    'auth.signup.visualAccent': 'is right here.',
    'auth.signup.visualDescription': 'Create an account, follow your plan, and see your progress.',
    'auth.remember': 'Remember',
    'auth.consistency': 'Consistency matters more than perfection.',
    'auth.today': 'Starting today',
    'auth.oneStep': 'You are only one step from starting.',
    'auth.footer': 'Keep going at your own pace',
    'auth.login.eyebrow': 'Your account',
    'auth.login.title': 'Welcome back',
    'auth.login.description': 'Log in to continue your journey.',
    'auth.signup.eyebrow': 'Begin your journey',
    'auth.signup.title': 'Create your account',
    'auth.signup.description': 'A few short steps until your training plan begins.',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.passwordHint': 'Your password must be at least six characters.',
    'auth.emailInvalid': 'Please enter a valid email address.',
    'auth.emailRequired': 'Email is required.',
    'auth.birthDate': 'Date of birth',
    'auth.selectDate': 'Choose a date',
    'auth.selectBirthDate': 'Choose your date of birth',
    'auth.terms': 'I accept the terms and conditions',
    'auth.signIn': 'Log in',
    'auth.signUp': 'Create account',
    'auth.noAccount': 'Do not have an account?',
    'auth.createAccount': 'Sign up',
    'auth.hasAccount': 'Already registered?',
    'auth.logIn': 'Log in',
    'training.newTab': 'New workout',
    'training.historyTab': 'Past workouts',
    'training.today': 'Today’s session',
    'training.move': 'Move,',
    'training.moveAccent': 'grow stronger.',
    'training.ready': 'Ready to begin',
    'training.chooseKicker': 'Choose a workout',
    'training.chooseTitle': 'Which workout would you like to do?',
    'training.stepOne': 'Step one',
    'training.stepNumber': '01',
    'training.startArrow': 'arrow_forward',
    'training.loading': 'Preparing workouts',
    'training.exercise': 'Workout',
    'training.selectExercise': 'Choose a workout',
    'training.exerciseRequired': 'Please choose a workout.',
    'training.selected': 'Selected workout',
    'training.choosePrompt': 'Ready to start?',
    'training.chooseFromList': 'Choose a workout from the list above',
    'training.duration': 'Duration',
    'training.seconds': 'seconds',
    'training.energy': 'Energy',
    'training.calories': 'calories',
    'training.start': 'Start workout',
    'training.saveFailed': 'Could not save the workout. Check your connection and try again.',
    'training.live': 'In progress',
    'training.active': 'Active workout',
    'training.progress': 'progress',
    'training.selectedExercise': 'Selected workout',
    'training.keepGoing': 'Keep going; this is the only step left.',
    'training.stop': 'Stop workout',
    'training.stopQuestion': 'Are you sure you want to stop this workout?',
    'training.completedSoFar': 'You have completed {value}% of this workout so far.',
    'common.yes': 'Yes',
    'common.no': 'No',
    'history.kicker': 'Workout journal',
    'history.title': 'Your progress',
    'history.sessions': 'recorded sessions',
    'history.searchLabel': 'Search workouts',
    'history.searchPlaceholder': 'Workout name or status',
    'history.name': 'Name',
    'history.duration': 'Duration',
    'history.calories': 'Calories',
    'history.date': 'Date',
    'history.state': 'Status',
    'history.noData': 'No data matching the filter “{value}”',
    'history.loadFailed': 'Could not load workout history.',
    'history.choosePage': 'Choose page',
    'paginator.itemsPerPage': 'Items per page',
    'paginator.next': 'Next page',
    'paginator.previous': 'Previous page',
    'paginator.first': 'First page',
    'paginator.last': 'Last page',
    'paginator.of': 'of',
    'state.canceled': 'Canceled',
    'state.completed': 'Completed',
  },
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly storageKey = 'fitness-language';
  private readonly languageSubject = new BehaviorSubject<AppLanguage>('fa');

  readonly language$ = this.languageSubject.asObservable();

  constructor(@Inject(DOCUMENT) private readonly document: Document) {}

  get language(): AppLanguage {
    return this.languageSubject.value;
  }

  get isRtl(): boolean {
    return this.language === 'fa';
  }

  initialize(): void {
    this.setLanguage(this.readStoredLanguage(), false);
  }

  toggleLanguage(): void {
    this.setLanguage(this.language === 'fa' ? 'en' : 'fa');
  }

  setLanguage(language: AppLanguage, persist = true): void {
    const isFarsi = language === 'fa';
    this.document.documentElement.lang = language;
    this.document.documentElement.dir = isFarsi ? 'rtl' : 'ltr';
    this.document.documentElement.dataset['language'] = language;
    this.languageSubject.next(language);

    if (persist) {
      try {
        this.document.defaultView?.localStorage?.setItem(this.storageKey, language);
      } catch {
        // The selected language remains active when storage is unavailable.
      }
    }
  }

  translate(key: string, params: Record<string, string | number> = {}): string {
    const message = translations[this.language][key] ?? key;
    return Object.entries(params).reduce(
      (result, [name, value]) => result.replaceAll(`{${name}}`, String(value)),
      message
    );
  }

  private readStoredLanguage(): AppLanguage {
    try {
      return this.document.defaultView?.localStorage?.getItem(this.storageKey) === 'en'
        ? 'en'
        : 'fa';
    } catch {
      return 'fa';
    }
  }
}
