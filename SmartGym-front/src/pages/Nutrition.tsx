import styles from "./Nutrition.module.css"

export default function Nutrition() {
  const meals = [
    { time: "Desayuno", foods: "Avena con frutas, huevos revueltos, café", calories: 420 },
    { time: "Media mañana", foods: "Batido de proteína con plátano", calories: 180 },
    { time: "Almuerzo", foods: "Pechuga de pollo, arroz integral, ensalada", calories: 580 },
    { time: "Merienda", foods: "Yogur griego con nueces y miel", calories: 240 },
    { time: "Cena", foods: "Salmón a la plancha, verduras al vapor", calories: 450 },
  ]

  const total = meals.reduce((a, m) => a + m.calories, 0)

  return (
    <div className={styles.nutritionPage}>
      <div className={styles.nutritionHeader}>
        <h1 className={styles.nutritionTitle}>Alimentación</h1>
        <p className={styles.nutritionSubtitle}>Plan nutricional del día</p>
      </div>

      <div className={styles.nutritionDailySummary}>
        <div className={styles.nutritionDailyHeader}>
          <span className={styles.nutritionDailyLabel}>Total del día</span>
          <span className={styles.nutritionDailyTotal}>{total} kcal</span>
        </div>
        <div className={styles.nutritionDailyBar}>
          <div className={styles.nutritionDailyProgress} style={{ width: `${(total / 2500) * 100}%` }} />
        </div>
        <p className={styles.nutritionDailyGoal}>Meta: 2500 kcal</p>
      </div>

      <div className={styles.nutritionMeals}>
        {meals.map((m) => (
          <div key={m.time} className={styles.mealCard}>
            <div className={styles.mealCardHeader}>
              <h3 className={styles.mealCardName}>{m.time}</h3>
              <span className={styles.mealCardCalories}>{m.calories} kcal</span>
            </div>
            <p className={styles.mealCardFoods}>{m.foods}</p>
          </div>
        ))}
      </div>
    </div>
  )
}