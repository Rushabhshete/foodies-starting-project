import React from 'react'
import style from './loading.module.css'

export default function MealsLoadingPage() {
  return (
    <h3 className={style.loading}>Fetching Meals...</h3>
  )
}
