import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'

import './App.css'

// Axios instance keeps the API base in one place.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000/api',
})

const emptyActivity = {
  user: '',
  activity_type: '',
  duration: '',
  distance: '',
  calories_burned: '',
}

const emptyNutrition = {
  user: '',
  meal_type: '',
  food_item: '',
  quantity: '',
  calories: '',
}

const emptyGoal = {
  user: '',
  goal_type: '',
  target_value: '',
  progress: '',
  deadline: '',
}

function App() {
  const [activities, setActivities] = useState([])
  const [nutrition, setNutrition] = useState([])
  const [goals, setGoals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const [activityForm, setActivityForm] = useState(emptyActivity)
  const [nutritionForm, setNutritionForm] = useState(emptyNutrition)
  const [goalForm, setGoalForm] = useState(emptyGoal)

  // Fetch all dashboard data in parallel for a fast first render.
  const refreshData = async () => {
    setLoading(true)
    setError('')
    try {
      const [activityRes, nutritionRes, goalRes] = await Promise.all([
        api.get('/activities/'),
        api.get('/nutrition/'),
        api.get('/goals/'),
      ])
      setActivities(activityRes.data)
      setNutrition(nutritionRes.data)
      setGoals(goalRes.data)
    } catch (err) {
      console.error(err)
      setError('Backend connection failed. Start the Django server first.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshData()
  }, [])

  const stats = useMemo(() => {
    const totalActivity = activities.length
    const totalActivityCalories = activities.reduce(
      (sum, item) => sum + Number(item.calories_burned || 0),
      0
    )
    const totalNutritionCalories = nutrition.reduce(
      (sum, item) => sum + Number(item.calories || 0),
      0
    )
    const activeGoals = goals.length
    return {
      totalActivity,
      totalActivityCalories: totalActivityCalories.toFixed(0),
      totalNutritionCalories: totalNutritionCalories.toFixed(0),
      activeGoals,
    }
  }, [activities, nutrition, goals])

  const recentActivities = useMemo(() => {
    return [...activities]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)
  }, [activities])

  const formatUser = (item) => item.user_username || `User #${item.user}`

  const toNumber = (value) => (value === '' ? null : Number(value))

  // Generic submit handler for all quick-add forms.
  const handleSubmit = async (endpoint, payload, reset) => {
    setNotice('')
    setError('')
    try {
      await api.post(endpoint, payload)
      setNotice('Saved successfully.')
      reset()
      refreshData()
    } catch (err) {
      console.error(err)
      setError('Save failed. Check form values and server logs.')
    }
  }

  const onActivitySubmit = (event) => {
    event.preventDefault()
    handleSubmit(
      '/activities/',
      {
        user: Number(activityForm.user),
        activity_type: activityForm.activity_type,
        duration: Number(activityForm.duration),
        distance: toNumber(activityForm.distance),
        calories_burned: Number(activityForm.calories_burned),
      },
      () => setActivityForm(emptyActivity)
    )
  }

  const onNutritionSubmit = (event) => {
    event.preventDefault()
    handleSubmit(
      '/nutrition/',
      {
        user: Number(nutritionForm.user),
        meal_type: nutritionForm.meal_type,
        food_item: nutritionForm.food_item,
        quantity: Number(nutritionForm.quantity),
        calories: Number(nutritionForm.calories),
      },
      () => setNutritionForm(emptyNutrition)
    )
  }

  const onGoalSubmit = (event) => {
    event.preventDefault()
    handleSubmit(
      '/goals/',
      {
        user: Number(goalForm.user),
        goal_type: goalForm.goal_type,
        target_value: Number(goalForm.target_value),
        progress: Number(goalForm.progress || 0),
        deadline: goalForm.deadline,
      },
      () => setGoalForm(emptyGoal)
    )
  }

  return (
    <div data-theme="fitforge" className="min-h-screen text-slate-100">
      <header className="hero-grid relative overflow-hidden px-6 pb-12 pt-8 md:px-12">
        <div className="mx-auto max-w-6xl">
          <nav className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-emerald-500/20 text-emerald-200 grid place-items-center text-sm font-semibold">
                FF
              </div>
              <div>
                <div className="text-sm uppercase tracking-[0.3em] text-emerald-200/70">FitForge</div>
                <div className="text-xs text-slate-400">Health and Wellness Hub</div>
              </div>
            </div>
            <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
              <a href="#progress" className="hover:text-white">Dashboard</a>
              <a href="#quick-add" className="hover:text-white">Quick Add</a>
              <a href="#insights" className="hover:text-white">Insights</a>
            </div>
            <div className="badge badge-outline border-emerald-400/40 text-emerald-200">Fitness OS</div>
          </nav>
          <h1 className="mt-4 text-4xl font-display font-semibold tracking-tight md:text-6xl">
            Health and Fitness Tracking Center
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            Track workouts, log nutrition, and hit your goals with a single dashboard.
            Designed to pair with your Django API in real time.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#quick-add" className="btn btn-primary shadow-glow">Start Logging</a>
            <a href="#progress" className="btn btn-ghost text-slate-200">See Progress</a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.25em] text-slate-400">
            <span className="badge badge-success badge-outline">Live API</span>
            <span className="badge badge-outline border-slate-600 text-slate-300">Personalized Plans</span>
            <span className="badge badge-outline border-slate-600 text-slate-300">Wearable Ready</span>
          </div>
        </div>
      </header>

      <main className="mx-auto -mt-8 max-w-6xl px-5 pb-12 md:px-12">
        <section id="progress" className="glass-panel rounded-3xl p-5 shadow-xl md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-display font-semibold">Dashboard Pulse</h2>
              <p className="text-slate-400">Latest snapshot across training, nutrition, and goals.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="badge badge-success badge-lg">API: {error ? 'Offline' : 'Online'}</div>
              {loading && <div className="badge badge-warning badge-lg">Syncing</div>}
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            <div className="stats bg-base-200 shadow">
              <div className="stat">
                <div className="stat-title text-slate-400">Workouts</div>
                <div className="stat-value text-emerald-300">{stats.totalActivity}</div>
                <div className="stat-desc text-slate-400">Sessions logged</div>
              </div>
            </div>
            <div className="stats bg-base-200 shadow">
              <div className="stat">
                <div className="stat-title text-slate-400">Burned</div>
                <div className="stat-value text-cyan-300">{stats.totalActivityCalories}</div>
                <div className="stat-desc text-slate-400">Calories out</div>
              </div>
            </div>
            <div className="stats bg-base-200 shadow">
              <div className="stat">
                <div className="stat-title text-slate-400">Intake</div>
                <div className="stat-value text-orange-300">{stats.totalNutritionCalories}</div>
                <div className="stat-desc text-slate-400">Calories in</div>
              </div>
            </div>
            <div className="stats bg-base-200 shadow">
              <div className="stat">
                <div className="stat-title text-slate-400">Goals</div>
                <div className="stat-value text-lime-300">{stats.activeGoals}</div>
                <div className="stat-desc text-slate-400">Active goals</div>
              </div>
            </div>
          </div>

          {error && <div className="alert alert-error mt-6">{error}</div>}
          {notice && <div className="alert alert-success mt-6">{notice}</div>}
        </section>

        <section id="quick-add" className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="glass-panel rounded-3xl p-5">
            <h3 className="text-xl font-display font-semibold">Quick Add</h3>
            <p className="text-slate-400">Send new entries straight to the API.</p>

            <div className="mt-5 grid gap-4">
              <div className="collapse collapse-arrow bg-base-200">
                <input type="radio" name="quick-add" defaultChecked />
                <div className="collapse-title text-sm font-semibold text-emerald-200">Activity</div>
                <div className="collapse-content">
                  <form onSubmit={onActivitySubmit} className="grid gap-3">
                    <div className="grid gap-3 md:grid-cols-2">
                      <FormField
                        label="User ID"
                        value={activityForm.user}
                        onChange={(value) => setActivityForm({ ...activityForm, user: value })}
                        type="number"
                      />
                      <FormField
                        label="Activity Type"
                        value={activityForm.activity_type}
                        onChange={(value) => setActivityForm({ ...activityForm, activity_type: value })}
                      />
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      <FormField
                        label="Duration (min)"
                        value={activityForm.duration}
                        onChange={(value) => setActivityForm({ ...activityForm, duration: value })}
                        type="number"
                      />
                      <FormField
                        label="Distance (km)"
                        value={activityForm.distance}
                        onChange={(value) => setActivityForm({ ...activityForm, distance: value })}
                        type="number"
                        required={false}
                      />
                    </div>
                    <FormField
                      label="Calories Burned"
                      value={activityForm.calories_burned}
                      onChange={(value) => setActivityForm({ ...activityForm, calories_burned: value })}
                      type="number"
                    />
                    <button className="btn btn-primary btn-sm">Save Activity</button>
                  </form>
                </div>
              </div>

              <div className="collapse collapse-arrow bg-base-200">
                <input type="radio" name="quick-add" />
                <div className="collapse-title text-sm font-semibold text-cyan-200">Nutrition</div>
                <div className="collapse-content">
                  <form onSubmit={onNutritionSubmit} className="grid gap-3">
                    <div className="grid gap-3 md:grid-cols-2">
                      <FormField
                        label="User ID"
                        value={nutritionForm.user}
                        onChange={(value) => setNutritionForm({ ...nutritionForm, user: value })}
                        type="number"
                      />
                      <FormField
                        label="Meal Type"
                        value={nutritionForm.meal_type}
                        onChange={(value) => setNutritionForm({ ...nutritionForm, meal_type: value })}
                      />
                    </div>
                    <FormField
                      label="Food Item"
                      value={nutritionForm.food_item}
                      onChange={(value) => setNutritionForm({ ...nutritionForm, food_item: value })}
                    />
                    <div className="grid gap-3 md:grid-cols-2">
                      <FormField
                        label="Quantity"
                        value={nutritionForm.quantity}
                        onChange={(value) => setNutritionForm({ ...nutritionForm, quantity: value })}
                        type="number"
                      />
                      <FormField
                        label="Calories"
                        value={nutritionForm.calories}
                        onChange={(value) => setNutritionForm({ ...nutritionForm, calories: value })}
                        type="number"
                      />
                    </div>
                    <button className="btn btn-secondary btn-sm">Save Nutrition</button>
                  </form>
                </div>
              </div>

              <div className="collapse collapse-arrow bg-base-200">
                <input type="radio" name="quick-add" />
                <div className="collapse-title text-sm font-semibold text-orange-200">Goal</div>
                <div className="collapse-content">
                  <form onSubmit={onGoalSubmit} className="grid gap-3">
                    <div className="grid gap-3 md:grid-cols-2">
                      <FormField
                        label="User ID"
                        value={goalForm.user}
                        onChange={(value) => setGoalForm({ ...goalForm, user: value })}
                        type="number"
                      />
                      <FormField
                        label="Goal Type"
                        value={goalForm.goal_type}
                        onChange={(value) => setGoalForm({ ...goalForm, goal_type: value })}
                      />
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      <FormField
                        label="Target Value"
                        value={goalForm.target_value}
                        onChange={(value) => setGoalForm({ ...goalForm, target_value: value })}
                        type="number"
                      />
                      <FormField
                        label="Progress"
                        value={goalForm.progress}
                        onChange={(value) => setGoalForm({ ...goalForm, progress: value })}
                        type="number"
                        required={false}
                      />
                    </div>
                    <FormField
                      label="Deadline"
                      value={goalForm.deadline}
                      onChange={(value) => setGoalForm({ ...goalForm, deadline: value })}
                      type="date"
                    />
                    <button className="btn btn-accent btn-sm">Save Goal</button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-5">
            <h3 className="text-xl font-display font-semibold">Recent Activity</h3>
            <p className="text-slate-400">Your five most recent workouts.</p>
            <div className="mt-4 space-y-4">
              {recentActivities.length === 0 && !loading && (
                <div className="text-slate-400">No activity yet. Add your first session.</div>
              )}
              {recentActivities.map((item) => (
                <div key={item.id} className="card bg-base-200">
                  <div className="card-body">
                    <div className="flex items-center justify-between">
                      <h4 className="card-title text-base font-semibold text-slate-200">
                        {item.activity_type}
                      </h4>
                      <span className="badge badge-outline text-slate-300">{item.duration} min</span>
                    </div>
                    <p className="text-slate-400">
                      {formatUser(item)} · {item.calories_burned} cal
                    </p>
                    {item.distance && (
                      <p className="text-slate-500">Distance: {item.distance} km</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="insights" className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="glass-panel rounded-3xl p-5">
            <h3 className="text-xl font-display font-semibold">Nutrition Log</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Calories</th>
                  </tr>
                </thead>
                <tbody>
                  {nutrition.length === 0 && !loading && (
                    <tr>
                      <td colSpan="2" className="text-slate-400">No nutrition entries.</td>
                    </tr>
                  )}
                  {nutrition.slice(0, 6).map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="font-semibold text-slate-200">{item.food_item}</div>
                        <div className="text-xs text-slate-400">{item.meal_type} · {formatUser(item)}</div>
                      </td>
                      <td className="text-slate-200">{item.calories}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-5">
            <h3 className="text-xl font-display font-semibold">Goals Tracker</h3>
            <div className="mt-4 space-y-4">
              {goals.length === 0 && !loading && (
                <div className="text-slate-400">No goals yet.</div>
              )}
              {goals.slice(0, 5).map((goal) => (
                <div key={goal.id} className="card bg-base-200">
                  <div className="card-body">
                    <div className="flex items-center justify-between">
                      <h4 className="card-title text-base">{goal.goal_type}</h4>
                      <span className="badge badge-outline">{goal.deadline}</span>
                    </div>
                    <p className="text-slate-400">{formatUser(goal)}</p>
                    <progress
                      className="progress progress-success w-full"
                      value={Number(goal.progress || 0)}
                      max={Number(goal.target_value || 100)}
                    ></progress>
                    <div className="text-xs text-slate-500">
                      {goal.progress} / {goal.target_value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

function FormField({ label, value, onChange, type = 'text', required = true }) {
  return (
    <label className="form-control">
      <div className="label">
        <span className="label-text text-slate-300">{label}</span>
      </div>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="input input-bordered bg-base-200 text-slate-100"
        required={required}
      />
    </label>
  )
}

export default App