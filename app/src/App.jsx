
import { useState, useEffect, useMemo } from 'react'
import { Plus, Check, Pencil, Trash2, Search, X, BarChart3, ListTodo } from 'lucide-react'

const initialTasks = [
  {id:1,title:'Подготовить обзор инструментов NLP для анализа тональности текста',category:'NLP',priority:'средний',status:'выполнено',deadline:'11.09'},
  {id:2,title:'Написать раздел ВКР по методологии',category:'ВКР',priority:'высокий',status:'в процессе',deadline:'16.12'},
  {id:3,title:'Проанализировать рынок языковых технологий',category:'Бизнес',priority:'средний',status:'выполнено',deadline:'7.11'},
  {id:4,title:'Разработать структуру онтологии',category:'Образование',priority:'средний',status:'выполнено',deadline:'30.10'},
  {id:5,title:'Сделать проект про речевые технологии',category:'Проект',priority:'высокий',status:'не выполнено',deadline:'26.12'},
  {id:6,title:'Подготовить презентацию для проектно-исследовательского семинара',category:'Учёба',priority:'низкий',status:'выполнено',deadline:'22.11'},
  {id:7,title:'Изучить статьи по семантическому поиску',category:'Исследование',priority:'низкий',status:'выполнено',deadline:'10.12'},
  {id:8,title:'Настроить пайплайн обработки текста на Python',category:'NLP',priority:'средний',status:'выполнено',deadline:'18.10'},
  {id:9,title:'Составить список источников по теме ВКР',category:'ВКР',priority:'средний',status:'выполнено',deadline:'2.10'},
  {id:10,title:'Провести case study по использованию языковых технологий в разработке систем тестирования',category:'Образование',priority:'средний',status:'выполнено',deadline:'15.11'},
  {id:11,title:'Подготовить текст статьи',category:'Исследование',priority:'низкий',status:'не выполнено',deadline:'1.02'},
  {id:12,title:'Разработка системы оцифровки',category:'ВКР',priority:'средний',status:'не выполнено',deadline:'22.12'}
]

const saved = () => {
  try {
    return JSON.parse(localStorage.getItem('tracker-items')) || initialTasks
  } catch {
    return initialTasks
  }
}

// Карточка задачи
function TaskCard({task,onToggle,onEdit,onDelete}) {
  return (
    <article className="task-card">
      <button className={`check ${task.status==='выполнено'?'checked':''}`}
        onClick={()=>onToggle(task.id)} aria-label="Изменить статус">
        {task.status==='выполнено' && <Check size={15}/>}
      </button>
      <div className="task-content">
        <div className="tags">
          <span className="category">{task.category}</span>
          <span className={`priority ${task.priority}`}>{task.priority}</span>
        </div>
        <h3 className={task.status==='выполнено'?'done':''}>{task.title}</h3>
        <div className="meta">
          <span>{task.status}</span>
          <span>Дедлайн: {task.deadline || 'не указан'}</span>
        </div>
      </div>
      <div className="actions">
        <button onClick={()=>onEdit(task)} aria-label="Редактировать"><Pencil size={16}/></button>
        <button onClick={()=>onDelete(task.id)} aria-label="Удалить"><Trash2 size={16}/></button>
      </div>
    </article>
  )
}

// Форма добавления и редактирования
function TaskForm({task,onSave,onClose,categories}) {
  const [form,setForm] = useState(task || {
    title:'',category:'ВКР',priority:'средний',
    status:'не выполнено',deadline:''
  })

  const update = (key,value) =>
    setForm(prev=>({...prev,[key]:value}))

  function submit(e) {
    e.preventDefault()
    if(!form.title.trim()) return
    onSave({...form,title:form.title.trim()})
  }

  return (
    <div className="overlay">
      <form className="modal" onSubmit={submit}>
        <button type="button" className="close" onClick={onClose}><X/></button>
        <h2>{task?'Редактировать задачу':'Новая задача'}</h2>

        <label>Название
          <input required value={form.title}
            onChange={e=>update('title',e.target.value)}/>
        </label>

        <label>Категория
          <input list="categories" value={form.category}
            onChange={e=>update('category',e.target.value)}/>
          <datalist id="categories">
            {categories.map(c=><option key={c} value={c}/>)}
          </datalist>
        </label>

        <label>Приоритет
          <select value={form.priority}
            onChange={e=>update('priority',e.target.value)}>
            <option>низкий</option>
            <option>средний</option>
            <option>высокий</option>
          </select>
        </label>

        <label>Статус
          <select value={form.status}
            onChange={e=>update('status',e.target.value)}>
            <option>не выполнено</option>
            <option>в процессе</option>
            <option>выполнено</option>
          </select>
        </label>

        <label>Дедлайн
          <input placeholder="дд.мм" value={form.deadline}
            onChange={e=>update('deadline',e.target.value)}/>
        </label>

        <div className="form-buttons">
          <button type="button" onClick={onClose}>Отмена</button>
          <button className="primary" type="submit">Сохранить</button>
        </div>
      </form>
    </div>
  )
}

// Поиск и фильтрация
function Filters({search,setSearch,category,setCategory,status,setStatus,sort,setSort,categories,reset}) {
  return (
    <section className="filters">
      <div className="search">
        <Search size={17}/>
        <input placeholder="Поиск задач..." value={search}
          onChange={e=>setSearch(e.target.value)}/>
      </div>

      <select value={category} onChange={e=>setCategory(e.target.value)}>
        <option>Все категории</option>
        {categories.map(c=><option key={c}>{c}</option>)}
      </select>

      <select value={status} onChange={e=>setStatus(e.target.value)}>
        <option>Все статусы</option>
        <option>выполнено</option>
        <option>не выполнено</option>
        <option>в процессе</option>
      </select>

      <select value={sort} onChange={e=>setSort(e.target.value)}>
        <option>По умолчанию</option>
        <option>По названию</option>
        <option>По приоритету</option>
      </select>

      <button onClick={reset}>Сбросить фильтры</button>
    </section>
  )
}

// Статистика
function Stats({items}) {
  const total=items.length
  const done=items.filter(t=>t.status==='выполнено').length
  const progress=items.filter(t=>t.status==='в процессе').length
  const percent=total?Math.round(done/total*100):0

  const categories=Object.entries(items.reduce((acc,t)=>{
    acc[t.category]=(acc[t.category]||0)+1
    return acc
  },{}))

  return (
    <section className="stats">
      <div className="stats-grid">
        <div className="stat"><span>Всего задач</span><strong>{total}</strong></div>
        <div className="stat"><span>Выполнено</span><strong>{done}</strong></div>
        <div className="stat"><span>В процессе</span><strong>{progress}</strong></div>
        <div className="stat"><span>Процент выполнения</span><strong>{percent}%</strong></div>
      </div>

      <h2>Задачи по категориям</h2>
      {categories.length ? categories.map(([name,count])=>(
        <div className="category-stat" key={name}>
          <div><span>{name}</span><b>{count}</b></div>
          <div className="bar"><i style={{width:`${count/Math.max(total,1)*100}%`}}/></div>
        </div>
      )) : <p>Нет данных для статистики.</p>}
    </section>
  )
}

export default function App() {
  const [items,setItems]=useState(saved)
  const [tab,setTab]=useState('list')
  const [search,setSearch]=useState('')
  const [category,setCategory]=useState('Все категории')
  const [status,setStatus]=useState('Все статусы')
  const [sort,setSort]=useState('По умолчанию')
  const [editing,setEditing]=useState(null)
  const [showForm,setShowForm]=useState(false)

  useEffect(()=>{
    localStorage.setItem('tracker-items',JSON.stringify(items))
  },[items])

  const categories=useMemo(
    ()=>[...new Set(items.map(t=>t.category).filter(Boolean))].sort(),
    [items]
  )

  const filtered=useMemo(()=>{
    let result=items.filter(t=>
      t.title.toLowerCase().includes(search.toLowerCase())
    )
    if(category!=='Все категории')
      result=result.filter(t=>t.category===category)
    if(status!=='Все статусы')
      result=result.filter(t=>t.status===status)

    if(sort==='По названию')
      result=[...result].sort((a,b)=>a.title.localeCompare(b.title,'ru'))

    if(sort==='По приоритету') {
      const rank={'высокий':0,'средний':1,'низкий':2}
      result=[...result].sort((a,b)=>rank[a.priority]-rank[b.priority])
    }
    return result
  },[items,search,category,status,sort])

  function saveTask(task) {
    if(editing) {
      setItems(prev=>prev.map(t=>t.id===editing.id?{...task,id:editing.id}:t))
    } else {
      setItems(prev=>[...prev,{...task,id:Math.max(0,...prev.map(t=>t.id))+1}])
    }
    setShowForm(false)
    setEditing(null)
  }

  function toggleTask(id) {
    setItems(prev=>prev.map(t=>t.id===id?{
      ...t,status:t.status==='выполнено'?'не выполнено':'выполнено'
    }:t))
  }

  function deleteTask(id) {
    if(window.confirm('Вы действительно хотите удалить задачу?')) {
      setItems(prev=>prev.filter(t=>t.id!==id))
    }
  }

  function reset() {
    setSearch('')
    setCategory('Все категории')
    setStatus('Все статусы')
    setSort('По умолчанию')
  }

  const done=items.filter(t=>t.status==='выполнено').length
  const percent=items.length?Math.round(done/items.length*100):0

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">✦ Focus<span>.</span></div>
        <p className="side-label">РАБОЧЕЕ ПРОСТРАНСТВО</p>
        <button className={tab==='list'?'nav active':'nav'} onClick={()=>setTab('list')}>
          <ListTodo size={18}/> Мои задачи
        </button>
        <button className={tab==='stats'?'nav active':'nav'} onClick={()=>setTab('stats')}>
          <BarChart3 size={18}/> Статистика
        </button>
        <div className="side-bottom">Данные сохраняются в браузере.</div>
      </aside>

      <main>
        <header className="topbar">
          <span>Рабочее пространство / {tab==='list'?'Мои задачи':'Статистика'}</span>
          <span className="user">F</span>
        </header>

        <div className="content">
          <div className="heading">
            <div>
              <small>ПЕРСОНАЛЬНОЕ ПЛАНИРОВАНИЕ ЗАДАЧ</small>
              <h1>{tab==='list'?'Мои задачи':'Статистика'}</h1>
              <p>Все важные дела в одном месте.</p>
            </div>
            {tab==='list' && <button className="add" onClick={()=>{setEditing(null);setShowForm(true)}}>
              <Plus size={18}/> Новая задача
            </button>}
          </div>

          <div className="summary">
            <div><b>{items.length}</b><span>Всего задач</span></div>
            <div><b>{done}</b><span>Выполнено</span></div>
            <div className="summary-progress">
              <span>Общий прогресс — {percent}%</span>
              <div className="bar"><i style={{width:percent+'%'}}/></div>
            </div>
          </div>

          {tab==='list' ? <>
            <Filters {...{search,setSearch,category,setCategory,status,setStatus,sort,setSort,categories,reset}}/>
            <div className="list-heading">
              <h2>Список задач</h2>
              <span>{filtered.length} из {items.length}</span>
            </div>
            {filtered.length ? <div className="task-list">
              {filtered.map(task=><TaskCard key={task.id} task={task}
                onToggle={toggleTask}
                onEdit={t=>{setEditing(t);setShowForm(true)}}
                onDelete={deleteTask}/>)}
            </div> : <div className="empty">
              <h3>Ничего не найдено</h3>
              <p>Попробуйте изменить запрос или сбросить фильтры.</p>
              <button onClick={reset}>Сбросить фильтры</button>
            </div>}
          </> : <Stats items={items}/>}
        </div>
        <footer>FOCUS TRACKER · ВАШ ПРОГРЕСС НАЧИНАЕТСЯ ЗДЕСЬ</footer>
      </main>

      {showForm && <TaskForm task={editing} categories={categories}
        onSave={saveTask} onClose={()=>{setShowForm(false);setEditing(null)}}/>}
    </div>
  )
}
