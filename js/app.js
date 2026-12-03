const $ = (s,
root=document) => root.querySelector(s);
const $$ = (s,
root=document) => [...root.querySelectorAll(s)];
const STORAGE = 'eyesOnTarget_v1';
const today = () => new Date().toISOString().slice(0,
10);
const uid = () => Math.random().toString(36).slice(2,
10);
const seed =  {
  tasks:[],
  habits:[ {
    id:uid(),
    name:'Read 20 minutes',
    icon:'📚',
    done:[]
  },
   {
    id:uid(),
    name:'Drink enough water',
    icon:'💧',
    done:[]
  },
   {
    id:uid(),
    name:'Practice coding',
    icon:'💻',
    done:[]
  }],
  xp:0,
  completed:0,
  streak:0,
  bestStreak:0,
  activity: {
  },
  claimed:[],
  created:today()
};
let users = JSON.parse(localStorage.getItem('eot_users')||'{}');
let currentUser = localStorage.getItem('eot_current')||'';
let data = null,
authMode='login',
taskFilter='all',
lang=localStorage.getItem('eot_lang')||'en';
const copy =  {
  en: {
    workspace:'WORKSPACE',
    dashboard:'Dashboard',
    tasks:'My Tasks',
    goals:'Goals & Habits',
    statistics:'Statistics',
    achievements:'Achievements',
    challenges:'Challenges',
    quote:'Small steps every day lead to big results.',
    logout:'Log out',
    focusMode:'Focus mode',
    welcomeBack:'WELCOME BACK',
    ready:'ready to level up?',
    welcomeSub:'Every completed task gets you closer to your target.',
    totalXp:'TOTAL XP',
    currentLevel:'CURRENT LEVEL',
    dayStreak:'DAY STREAK',
    completed:'COMPLETED',
    days:'days',
    keepGoing:'Keep pushing forward',
    streakSub:'Consistency is your superpower',
    completedSub:'Tasks completed overall',
    yourJourney:'YOUR JOURNEY',
    levelProgress:'Level progress',
    levelDesc:'Build your momentum, one win at a time.',
    nextReward:'Next milestone',
    quickActions:'QUICK ACTIONS',
    makeItCount:'Make it count',
    addTask:'Add a new task',
    addTaskSub:'Turn intention into action',
    trackHabit:'Track a habit',
    trackHabitSub:'Show up for yourself',
    dailyChallenge:'Daily challenge',
    dailyChallengeSub:'Push your limits',
    focusToday:'FOCUS FOR TODAY',
    todaysTasks:"Today's tasks",
    viewAll:'View all ↗',
    consistency:'CONSISTENCY',
    weeklyActivity:'Weekly activity',
    last7:'LAST 7 DAYS',
    getThingsDone:'GET THINGS DONE',
    taskArena:'Your task arena',
    taskIntro:'Break big ambitions into small, winnable missions.',
    newTask:'New task',
    allTasks:'All tasks',
    active:'Active',
    done:'Completed',
    showUp:'SHOW UP DAILY',
    goalsHabitsTitle:'Goals & habits',
    goalsIntro:'Your future is built by what you repeat.',
    newHabit:'New habit',
    dailyRitual:'DAILY RITUAL',
    consistencyWins:'Consistency beats intensity.',
    ritualSub:'Complete your habits today and keep your streak alive.',
    doneToday:'DONE TODAY',
    dataDriven:'DATA-DRIVEN GROWTH',
    yourStats:'Your statistics',
    statsIntro:"Look how far you've come. Keep the momentum.",
    tasksDone:'TASKS DONE',
    xpEarned:'XP EARNED',
    bestStreak:'BEST STREAK',
    allTime:'All time',
    earnedTotal:'Total experience earned',
    daysInRow:'Days in a row',
    yourConsistency:'YOUR CONSISTENCY',
    activityOverview:'Activity overview',
    thisWeek:'THIS WEEK',
    keepTheMomentum:'Keep the momentum going.',
    insightText:"Progress isn't always loud. Every small action is proof that you're moving forward.",
    proofOfProgress:'PROOF OF PROGRESS',
    achievementRoom:'Achievement room',
    achievementIntro:'Every milestone deserves to be celebrated.',
    littleByLittle:'LITTLE BY LITTLE',
    dailyMissions:'Daily challenges',
    challengeIntro:'Short missions. Extra XP. A stronger you.',
    challengeOfDay:'CHALLENGE OF THE DAY',
    oneMoreStep:'One more step than yesterday.',
    challengeBannerSub:'Pick a mission, complete it, and collect your reward.',
    footerLine:'Built for progress, not perfection.',
    createTask:'Create a task',
    taskName:'Task name',
    category:'Category',
    reward:'XP reward',
    createMission:'Create mission ↗',
    createHabit:'Create a habit',
    habitName:'Habit name',
    habitIcon:'Choose an icon',
    createHabitBtn:'Create habit ↗',
    missions:'MISSIONS',
    emptyTasks:'No missions here yet. Add one and get moving!',
    noHabits:'No habits yet. Start with one small promise.',
    complete:'Complete',
    completedBtn:'Completed ✓',
    login:'Sign in',
    signup:'Create account',
    welcome:'Welcome back.',
    signSub:'Sign in to continue your journey.',
    createAccount:'Create your account.',
    signUpSub:'Your progress journey starts today.',
    enter:'Enter dashboard ↗',
    register:'Create account ↗',
    logged:'Welcome back!',
    created:'Account created. Let’s go!',
    invalid:'Incorrect username or password.',
    exists:'That username is already taken.',
    habitDone:'Habit checked in! +15 XP',
    taskDone:'Mission complete! XP added.',
    taskUndone:'Task marked as active. XP removed.',
    challengeDone:'Challenge complete! Bonus XP earned.',
    already:'Already completed today.',
    taskCreated:'Mission added to your list.',
    habitCreated:'Habit added to your routine.',
    levelUp:'LEVEL UP! You reached level',
    daysLabel:'days',
    streak:'day streak',
    noChallenge:'All challenges completed. You are unstoppable!'
  },
  ar: {
    workspace:'مساحة العمل',
    dashboard:'الرئيسية',
    tasks:'مهامي',
    goals:'الأهداف والعادات',
    statistics:'الإحصائيات',
    achievements:'الإنجازات',
    challenges:'التحديات',
    quote:'خطوات صغيرة كل يوم تصنع نتائج كبيرة.',
    logout:'تسجيل الخروج',
    focusMode:'وضع التركيز',
    welcomeBack:'أهلاً بعودتك',
    ready:'جاهز تحقق مستوى جديد؟',
    welcomeSub:'كل مهمة تنجزها بتقربك أكتر من هدفك.',
    totalXp:'إجمالي الخبرة',
    currentLevel:'المستوى الحالي',
    dayStreak:'سلسلة الالتزام',
    completed:'المهام المكتملة',
    days:'أيام',
    keepGoing:'كمل التقدم للأمام',
    streakSub:'الاستمرارية هي قوتك',
    completedSub:'إجمالي المهام المنجزة',
    yourJourney:'رحلتك',
    levelProgress:'تقدم المستوى',
    levelDesc:'ابني تقدمك، إنجاز صغير كل مرة.',
    nextReward:'المحطة القادمة',
    quickActions:'اختصارات سريعة',
    makeItCount:'ابدأ وحقق إنجاز',
    addTask:'أضف مهمة جديدة',
    addTaskSub:'حوّل نيتك لفعل',
    trackHabit:'تابع عادة',
    trackHabitSub:'التزم بنفسك',
    dailyChallenge:'تحدي اليوم',
    dailyChallengeSub:'اختبر قدراتك',
    focusToday:'تركيز اليوم',
    todaysTasks:'مهام النهارده',
    viewAll:'عرض الكل ↗',
    consistency:'الاستمرارية',
    weeklyActivity:'نشاط الأسبوع',
    last7:'آخر 7 أيام',
    getThingsDone:'أنجز مهامك',
    taskArena:'ساحة مهامك',
    taskIntro:'قسم أهدافك الكبيرة لمهام صغيرة تقدر تنجزها.',
    newTask:'مهمة جديدة',
    allTasks:'كل المهام',
    active:'الحالية',
    done:'المكتملة',
    showUp:'التزم كل يوم',
    goalsHabitsTitle:'الأهداف والعادات',
    goalsIntro:'مستقبلك بيتبني من الحاجات اللي بتكررها.',
    newHabit:'عادة جديدة',
    dailyRitual:'روتين يومي',
    consistencyWins:'الاستمرارية أهم من الحماس.',
    ritualSub:'أنجز عاداتك النهارده وحافظ على سلسلة التزامك.',
    doneToday:'تم اليوم',
    dataDriven:'تطور بالأرقام',
    yourStats:'إحصائياتك',
    statsIntro:'شوف وصلت لفين، وكمل بنفس القوة.',
    tasksDone:'المهام المنجزة',
    xpEarned:'نقاط الخبرة',
    bestStreak:'أفضل سلسلة',
    allTime:'كل الوقت',
    earnedTotal:'إجمالي الخبرة المكتسبة',
    daysInRow:'أيام متتالية',
    yourConsistency:'استمراريتك',
    activityOverview:'ملخص النشاط',
    thisWeek:'هذا الأسبوع',
    keepTheMomentum:'حافظ على تقدمك.',
    insightText:'التقدم مش لازم يكون واضح كل يوم. كل خطوة صغيرة دليل إنك بتتحرك للأمام.',
    proofOfProgress:'دليل تقدمك',
    achievementRoom:'قاعة الإنجازات',
    achievementIntro:'كل مرحلة وصلت لها تستحق الاحتفال.',
    littleByLittle:'واحدة واحدة',
    dailyMissions:'التحديات اليومية',
    challengeIntro:'مهام قصيرة، نقاط إضافية، ونسخة أقوى منك.',
    challengeOfDay:'تحدي اليوم',
    oneMoreStep:'خطوة زيادة عن امبارح.',
    challengeBannerSub:'اختار مهمة وأنجزها واجمع مكافأتك.',
    footerLine:'مصمم للتقدم، مش للمثالية.',
    createTask:'إنشاء مهمة',
    taskName:'اسم المهمة',
    category:'التصنيف',
    reward:'نقاط الخبرة',
    createMission:'إنشاء المهمة ↗',
    createHabit:'إنشاء عادة',
    habitName:'اسم العادة',
    habitIcon:'اختار أيقونة',
    createHabitBtn:'إنشاء العادة ↗',
    missions:'مهمة',
    emptyTasks:'مفيش مهام هنا لسه. أضف مهمة وابدأ!',
    noHabits:'لسه مفيش عادات. ابدأ بوعد صغير لنفسك.',
    complete:'إنجاز',
    completedBtn:'مكتملة ✓',
    login:'دخول',
    signup:'إنشاء حساب',
    welcome:'أهلاً بعودتك.',
    signSub:'سجل دخولك عشان تكمل رحلتك.',
    createAccount:'أنشئ حسابك.',
    signUpSub:'رحلة تقدمك بتبدأ النهارده.',
    enter:'دخول للوحة ↗',
    register:'إنشاء حساب ↗',
    logged:'نورت من جديد!',
    created:'الحساب اتعمل. يلا بينا!',
    invalid:'اسم المستخدم أو كلمة المرور غير صحيحة.',
    exists:'اسم المستخدم مستخدم بالفعل.',
    habitDone:'تم تسجيل العادة! +15 XP',
    taskDone:'أنجزت المهمة! تمت إضافة النقاط.',
    taskUndone:'تم إلغاء إنجاز المهمة وخصم نقاطها.',
    challengeDone:'أنجزت التحدي! حصلت على نقاط إضافية.',
    already:'تم إنجازها النهارده بالفعل.',
    taskCreated:'تمت إضافة المهمة.',
    habitCreated:'تمت إضافة العادة.',
    levelUp:'مستوى جديد! وصلت للمستوى',
    daysLabel:'أيام',
    streak:'يوم التزام',
    noChallenge:'أنهيت كل التحديات. أنت لا تتوقف!'
  }
};
const t = k => copy[lang][k] || copy.en[k] || k;
const save = () =>  {
  if(currentUser&&data) {
    users[currentUser]=data;
    localStorage.setItem('eot_users',
    JSON.stringify(users));
  }
};
const xpLevel = () => Math.floor(data.xp/500)+1;
const progressXp = () => data.xp%500;
function toast(msg) {
  const el=$('#toast');
  el.textContent=msg;
  el.classList.add('show');
  setTimeout(()=>el.classList.remove('show'),
  2400)
}
function addXp(n) {
  const old=xpLevel();
  data.xp+=n;
  if(xpLevel()>old)toast(`${t('levelUp')} ${xpLevel()}!`);
  save();
  render()
}
function go(page) {
  $$('.page').forEach(p=>p.classList.toggle('active',
  p.id===`page-${page}`));
  $$('.nav-link[data-page]').forEach(b=>b.classList.toggle('active',
  b.dataset.page===page));
  const names= {
    dashboard:t('dashboard'),
    tasks:t('tasks'),
    goals:t('goals'),
    statistics:t('statistics'),
    achievements:t('achievements'),
    challenges:t('challenges')
  };
  $('#pageTitle').innerHTML=`${names[page]||'Dashboard'}<span>.</span>`;
  history.replaceState(null,
  '',
  `#${page}`);
  if(page==='statistics')renderStats();
  if(page==='achievements')renderBadges();
  if(page==='challenges')renderChallenges();
  window.scrollTo( {
    top:0,
    behavior:'smooth'
  })
}
function renderTasks() {
  const list=$('#tasksList'),
  dash=$('#dashboardTasks');
  let tasks=data.tasks;
  const filtered=tasks.filter(x=>taskFilter==='all'||(taskFilter==='active'&&!x.done)||(taskFilter==='done'&&x.done));
  $('#taskCountLabel').textContent=`${tasks.length} ${t('missions')}`;
  $('#taskNavCount').textContent=tasks.filter(x=>!x.done).length;
  const html=(arr,
  compact=false)=>arr.length?arr.map(x=>`<div class="task-item ${x.done?'done':''}" data-id="${x.id}"><button class="task-check" data-action="toggle-task" aria-label="Complete task">${x.done?'✓':''}</button><div class="task-info"><b>${escapeHtml(x.name)}</b><small>${escapeHtml(x.category)} · ${x.done?'Completed':'In progress'}</small></div><span class="xp-tag">✧ ${x.xp} XP</span>${compact?'':`<button class="delete-task" data-action="delete-task" aria-label="Delete task">×</button>`}</div>`).join(''):`<div class="empty-state"><span>◎</span>${t('emptyTasks')}</div>`;
  list.innerHTML=html(filtered);
  dash.innerHTML=html(tasks.filter(x=>!x.done).slice(0,
  4),
  true)
}
function renderHabits() {
  const list = $('#habitsList');
  const done = data.habits.filter(h => h.done.includes(today())).length;

  $('#habitDoneCount').textContent = `${done}/${data.habits.length}`;

  list.innerHTML = data.habits.length
    ? data.habits.map(h => {
        const checked = h.done.includes(today());
        const buttonLabel = checked ? t('completedBtn') : `✓ ${t('complete')}`;
        const description = checked
          ? (lang === 'ar' ? 'أنت ملتزم النهارده، كمل!' : 'You showed up today. Keep it going!')
          : (lang === 'ar' ? 'خطوة صغيرة كل يوم.' : 'A little progress every day.');

        return `
          <article class="habit-card ${checked ? 'completed' : ''}">
            <div class="habit-head">
              <span class="habit-emoji">${h.icon}</span>
              <span class="habit-streak">♨ ${h.streak || 0} ${t('daysLabel')}</span>
            </div>
            <h3>${escapeHtml(h.name)}</h3>
            <p>${description}</p>
            <button class="primary-btn" data-habit="${h.id}" aria-pressed="${checked}">
              ${buttonLabel}
            </button>
          </article>
        `;
      }).join('')
    : `<div class="empty-state">${t('noHabits')}</div>`;
}

function toggleHabitCompletion(habit) {
  if (!habit) return;

  // Older saved accounts may not have these fields yet.
  if (!Array.isArray(habit.done)) habit.done = [];
  if (!data.activity) data.activity = {};

  const todayDate = today();
  const isCompleted = habit.done.includes(todayDate);

  if (isCompleted) {
    habit.done = habit.done.filter(date => date !== todayDate);
    habit.streak = Math.max(0, (Number(habit.streak) || 0) - 1);
    data.xp = Math.max(0, (Number(data.xp) || 0) - 15);

    const activityCount = Number(data.activity[todayDate]) || 0;
    if (activityCount <= 1) delete data.activity[todayDate];
    else data.activity[todayDate] = activityCount - 1;

    recalculateStreak();
    toast(lang === 'ar' ? 'تم إلغاء إنجاز العادة.' : 'Habit marked as incomplete.');
  } else {
    habit.done.push(todayDate);
    habit.streak = (Number(habit.streak) || 0) + 1;
    data.xp = (Number(data.xp) || 0) + 15;
    data.activity[todayDate] = (Number(data.activity[todayDate]) || 0) + 1;
    updateStreak();
    toast(t('habitDone'));
  }

  save();
  render();
}

function weekValues() {
  let a=[];
  for(let i=6;
  i>=0;
  i--) {
    let d=new Date();
    d.setDate(d.getDate()-i);
    let key=d.toISOString().slice(0,
    10);
    a.push( {
      key,
      label:d.toLocaleDateString(lang==='ar'?'ar-EG':'en-US',
       {
        weekday:'short'
      }),
      value:data.activity[key]||0
    })
  }
  return a
}
function chart(el,
large=false) {
  const vals=weekValues(),
  max=Math.max(1,
  ...vals.map(v=>v.value));
  el.innerHTML=vals.map((v,
  i)=>`<div class="day-col"><div class="day-bar ${v.value?'has-data':''} ${i===6?'today':''}" style="--h:${Math.max(5,v.value/max*100)}%" title="${v.value} completed"></div><small>${v.label}</small></div>`).join('')
}
function render() {
  if(!data)return;
  const lvl=xpLevel(),
  prog=progressXp(),
  percent=prog/500*100;
  $('#totalXp').textContent=data.xp;
  $('#levelValue').textContent=String(lvl).padStart(2,
  '0');
  $('#streakValue').innerHTML=`${data.streak||0} <small>${t('days')}</small>`;
  $('#completedValue').textContent=data.completed;
  $('#xpBar').style.width=percent+'%';
  $('#journeyBar').style.width=percent+'%';
  $('#xpProgress').textContent=`${prog} / 500 XP to next level` ;
  $('#journeyText').textContent=`${prog} / 500 XP`;
  $('#levelBadge').textContent=`LVL ${lvl}`;
  $('#orbLevel').textContent=lvl;
  $('#nextMilestone').textContent=`Level ${lvl+1} · ${lvl*500+500} XP`;
  $('#levelTitle').textContent=lvl<3?'Rookie Explorer':lvl<5?'Focused Achiever':lvl<10?'Goal Crusher':'Legend in Progress';
  $('#userName').textContent=currentUser;
  $('#welcomeName').textContent=currentUser;
  $('#avatar').textContent=currentUser[0]?.toUpperCase()||'P';
  $('#datePill').textContent=new Date().toLocaleDateString(lang==='ar'?'ar-EG':'en-US',
   {
    weekday:'short',
    month:'short',
    day:'numeric'
  });
  $('#todayLabel').textContent=new Date().toLocaleDateString(lang==='ar'?'ar-EG':'en-US',
   {
    month:'long',
    year:'numeric'
  }).toUpperCase();
  renderTasks();
  renderHabits();
  chart($('#weekChart'));
  renderStats()
}
function renderStats() {
  $('#statTasks').textContent=data.completed;
  $('#statXp').textContent=data.xp;
  $('#statStreak').textContent=data.bestStreak||data.streak||0;
  chart($('#statsChart'),
  true)
}
const badgeDefs=[['🌱',
'First Steps',
'Complete your first task',
d=>d.completed>=1],
['⚡',
'Getting Started',
'Earn 100 XP',
d=>d.xp>=100],
['🔥',
'On Fire',
'Reach a 3-day streak',
d=>d.bestStreak>=3||d.streak>=3],
['🎯',
'Task Hunter',
'Complete 10 tasks',
d=>d.completed>=10],
['💎',
'Dedicated',
'Earn 500 XP',
d=>d.xp>=500],
['👑',
'Unstoppable',
'Complete 30 tasks',
d=>d.completed>=30]];
function renderBadges() {
  const unlocked=badgeDefs.filter(b=>b[3](data)).length;
  $('#badgeCount').textContent=`${unlocked} / ${badgeDefs.length} UNLOCKED`;
  $('#badgesGrid').innerHTML=badgeDefs.map(b=> {
    let yes=b[3](data);
    return `<article class="badge-card ${yes?'unlocked':''}"><div class="badge-art">${b[0]}</div><b>${b[1]}</b><p>${b[2]}</p><span class="badge-state">${yes?'✦ UNLOCKED':'⌑ LOCKED'}</span></article>`
  }).join('')
}
const challengeDefs=[['📖',
'Deep Focus',
'Study or read for 25 minutes without distractions.',
30,
'focus'],
['🧹',
'Clear the Deck',
'Complete any one task on your list.',
20,
'task'],
['💧',
'Healthy Reset',
'Check in on one of your daily habits.',
15,
'habit']];
function renderChallenges() {
  $('#challengesGrid').innerHTML=challengeDefs.map(c=> {
    let done=data.claimed.includes(today()+c[4]);
    return `<article class="challenge-card ${done?'completed':''}"><span>${c[0]}</span><h3>${c[1]}</h3><p>${c[2]}</p><div class="challenge-reward">✧ ${c[3]} BONUS XP</div><button class="primary-btn" data-challenge="${c[4]}" ${done?'disabled':''}>${done?'Completed ✓':'Claim challenge ↗'}</button></article>`
  }).join('')
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}
function openModal(id){$('#'+id).classList.add('show')}function closeModal(id){$('#'+id).classList.remove('show')}
function applyLanguage(){document.documentElement.lang=lang;document.body.classList.toggle('rtl',lang==='ar');document.body.dir=lang==='ar'?'rtl':'ltr';$$('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));$('#langBtn').textContent=lang==='en'?'عربي':'EN';$('#authHeading').textContent=authMode==='login'?t('welcome'):t('createAccount');$('#authSub').textContent=authMode==='login'?t('signSub'):t('signUpSub');$('#authSubmit').textContent=authMode==='login'?t('enter'):t('register');if(data)render();const page=location.hash.slice(1);if(page)go(page)}
function showAuth(){openModal('authModal');$('#authClose').style.display='none';applyLanguage()}
function setAuth(mode){authMode=mode;$$('.auth-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.auth===mode));applyLanguage();$('#authError').textContent=''}
function updateStreak(){
  const last=localStorage.getItem(`eot_last_${currentUser}`);
  if(last!==today()){
    const y=new Date();
    y.setDate(y.getDate()-1);
    const yesterday=y.toISOString().slice(0,10);
    data.streak=last===yesterday?(data.streak||0)+1:1;
    data.bestStreak=Math.max(data.bestStreak||0,data.streak);
    localStorage.setItem(`eot_last_${currentUser}`,today());
  }
}
function recalculateStreak(){
  const activeDays=Object.keys(data.activity||{})
    .filter(day=>(data.activity[day]||0)>0)
    .sort();
  if(!activeDays.length){
    data.streak=0;
    localStorage.removeItem(`eot_last_${currentUser}`);
    return;
  }
  const latest=activeDays[activeDays.length-1];
  const cursor=new Date(`${latest}T12:00:00`);
  let streak=0;
  while(data.activity[cursor.toISOString().slice(0,10)]>0){
    streak++;
    cursor.setDate(cursor.getDate()-1);
  }
  data.streak=streak;
  data.bestStreak=Math.max(data.bestStreak||0,streak);
  localStorage.setItem(`eot_last_${currentUser}`,latest);
}
function toggleTaskCompletion(task){
  if(!task)return;
  if(!task.done){
    task.done=true;
    task.doneAt=today();
    data.completed=(data.completed||0)+1;
    data.activity[today()]=(data.activity[today()]||0)+1;
    data.xp+=task.xp||0;
    updateStreak();
    toast(t('taskDone'));
  }else{
    const completedDate=task.doneAt||today();
    task.done=false;
    delete task.doneAt;
    data.completed=Math.max(0,(data.completed||0)-1);
    data.xp=Math.max(0,(data.xp||0)-(task.xp||0));
    if(data.activity[completedDate]){
      data.activity[completedDate]=Math.max(0,data.activity[completedDate]-1);
      if(data.activity[completedDate]===0)delete data.activity[completedDate];
    }
    recalculateStreak();
    toast(t('taskUndone'));
  }
  save();
  render();
}
function init(){setTimeout(()=>{$('#intro').classList.add('hide');$('#appShell').classList.add('ready')},1500);$('#themeBtn').addEventListener('click',()=>{document.body.classList.toggle('light');localStorage.setItem('eot_theme',document.body.classList.contains('light')?'light':'dark');$('#themeBtn').textContent=document.body.classList.contains('light')?'☾':'☼'});if(localStorage.getItem('eot_theme')==='light'){document.body.classList.add('light');$('#themeBtn').textContent='☾'}$('#langBtn').addEventListener('click',()=>{lang=lang==='en'?'ar':'en';localStorage.setItem('eot_lang',lang);applyLanguage()});
$$('[data-page]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));$('#openTaskModal').onclick=()=>openModal('taskModal');$('#openHabitModal').onclick=()=>openModal('habitModal');$$('[data-close]').forEach(b=>b.onclick=()=>closeModal(b.dataset.close));$$('.modal-backdrop').forEach(m=>m.addEventListener('click',e=>{if(e.target===m&&m.id!=='authModal')m.classList.remove('show')}));$$('.auth-tabs button').forEach(b=>b.onclick=()=>setAuth(b.dataset.auth));
$('#authForm').onsubmit=e=>{e.preventDefault();const name=$('#authUsername').value.trim(),pass=$('#authPassword').value;if(authMode==='signup'){if(users[name]){$('#authError').textContent=t('exists');return}users[name]={...structuredClone(seed),password:pass};localStorage.setItem('eot_users',JSON.stringify(users));currentUser=name;data=users[name];toast(t('created'))}else{if(!users[name]||users[name].password!==pass){$('#authError').textContent=t('invalid');return}currentUser=name;data=users[name];toast(t('logged'))}localStorage.setItem('eot_current',currentUser);$('#authModal').classList.remove('show');updateStreak();save();render();go('dashboard')};
$('#logoutBtn').onclick=()=>{save();localStorage.removeItem('eot_current');currentUser='';data=null;setAuth('login');showAuth()};
$('#taskForm').onsubmit=e=>{e.preventDefault();data.tasks.unshift({id:uid(),name:$('#taskName').value.trim(),category:$('#taskCategory').value,xp:+$('#taskXp').value,done:false,created:today()});save();render();closeModal('taskModal');e.target.reset();toast(t('taskCreated'))};
$('#habitForm').onsubmit=e=>{e.preventDefault();data.habits.push({id:uid(),name:$('#habitName').value.trim(),icon:$('#habitIcon').value,done:[],streak:0});save();render();closeModal('habitModal');e.target.reset();toast(t('habitCreated'))};
$('#tasksList').addEventListener('click',e=>{
  const item=e.target.closest('.task-item');
  if(!item)return;
  const task=data.tasks.find(x=>x.id===item.dataset.id);
  if(e.target.closest('[data-action="toggle-task"]')){
    toggleTaskCompletion(task);
  }else if(e.target.closest('[data-action="delete-task"]')){
    data.tasks=data.tasks.filter(x=>x.id!==task.id);
    save();
    render();
  }
});
$('#dashboardTasks').addEventListener('click',e=>{
  const item=e.target.closest('.task-item');
  if(!item)return;
  const task=data.tasks.find(x=>x.id===item.dataset.id);
  if(e.target.closest('[data-action="toggle-task"]')){
    toggleTaskCompletion(task);
  }
});
$('#habitsList').addEventListener('click', e => {
  const button = e.target.closest('button[data-habit]');
  if (!button || !$('#habitsList').contains(button)) return;
  e.preventDefault();
  const habitId = button.getAttribute('data-habit');
  const habit = data.habits.find(item => String(item.id) === habitId);
  if (!habit) return;
  toggleHabitCompletion(habit);
});
$('#challengesGrid').addEventListener('click',e=>{const b=e.target.closest('[data-challenge]');if(!b)return;const c=challengeDefs.find(x=>x[4]===b.dataset.challenge),key=today()+c[4];if(data.claimed.includes(key))return;data.claimed.push(key);data.xp+=c[3];save();render();renderChallenges();toast(t('challengeDone'))});
$$('.filter').forEach(b=>b.onclick=()=>{taskFilter=b.dataset.filter;$$('.filter').forEach(x=>x.classList.toggle('active',x===b));renderTasks()});
applyLanguage();if(currentUser&&users[currentUser]){data=users[currentUser];delete data.password;updateStreak();render();go(location.hash.slice(1)||'dashboard')}else{setAuth('login');showAuth()}
}
init();
