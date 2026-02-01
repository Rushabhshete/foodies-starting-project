"use server";

import { redirect } from "next/navigation";
import { saveMeal } from "./meals";
import { revalidatePath } from "next/cache";
function isInvalidText(text){
  return !text || text.trim() === '';
}

export async function shareMeal(prevState,formdData) {
  const meal = {
    title: formdData.get("title"),
    summary: formdData.get("summary"),
    instructions: formdData.get("instructions"),
    image: formdData.get("image"),
    creator: formdData.get("name"),
    creator_email: formdData.get("email"),
  };

  if (
    isInvalidText(meal.title) ||
    isInvalidText(meal.summary) ||
    isInvalidText(meal.instructions) ||
    isInvalidText(meal.creator) ||
    isInvalidText(meal.creator_email) ||
    !meal.creator_email.includes('@') ||
    !meal.image || meal.image.size === 0
  ){
    // throw new Error('invalid Input')
    return {
      message: 'invalid input'
    };
  }
    //   console.log(meal);
    await saveMeal(meal);
    revalidatePath('/meals');
  redirect("/meals");
}
