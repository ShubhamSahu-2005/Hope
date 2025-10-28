"use server"

import { getCollection } from "@/lib/db"
import { auth } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"
import { ObjectId } from "mongodb"

export type Skill = {
  id: string
  user_id: string
  name: string
  category: string | null
  description: string | null
  proficiency_level: string
  learning_status: string
  started_date: Date
  updated_at: Date
  resources: string | null
  notes: string | null
}

export async function getSkills(): Promise<Skill[]> {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  try {
    const skillsCollection = await getCollection('skills')
    const skills = await skillsCollection
      .find({ user_id: userId })
      .sort({ started_date: -1 })
      .toArray()

    return skills.map(skill => ({
      id: skill._id.toString(),
      user_id: skill.user_id,
      name: skill.name,
      category: skill.category || null,
      description: skill.description || null,
      proficiency_level: skill.proficiency_level,
      learning_status: skill.learning_status,
      started_date: skill.started_date,
      updated_at: skill.updated_at,
      resources: skill.resources || null,
      notes: skill.notes || null,
    }))
  } catch (error) {
    console.error('Error fetching skills:', error)
    throw new Error('Failed to fetch skills')
  }
}

export async function createSkill(formData: FormData) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  const name = formData.get("name") as string
  const category = formData.get("category") as string
  const description = formData.get("description") as string
  const proficiency_level = formData.get("proficiency_level") as string
  const learning_status = formData.get("learning_status") as string
  const resources = formData.get("resources") as string
  const notes = formData.get("notes") as string

  try {
    const skillsCollection = await getCollection('skills')
    await skillsCollection.insertOne({
      user_id: userId,
      name,
      category: category || null,
      description: description || null,
      proficiency_level,
      learning_status,
      started_date: new Date(),
      updated_at: new Date(),
      resources: resources || null,
      notes: notes || null,
    })

    revalidatePath("/skills")
  } catch (error) {
    console.error('Error creating skill:', error)
    throw new Error('Failed to create skill')
  }
}

export async function updateSkill(id: string, formData: FormData) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  const name = formData.get("name") as string
  const category = formData.get("category") as string
  const description = formData.get("description") as string
  const proficiency_level = formData.get("proficiency_level") as string
  const learning_status = formData.get("learning_status") as string
  const resources = formData.get("resources") as string
  const notes = formData.get("notes") as string

  try {
    const skillsCollection = await getCollection('skills')
    const result = await skillsCollection.updateOne(
      { _id: new ObjectId(id), user_id: userId },
      {
        $set: {
          name,
          category: category || null,
          description: description || null,
          proficiency_level,
          learning_status,
          resources: resources || null,
          notes: notes || null,
          updated_at: new Date(),
        }
      }
    )

    if (result.matchedCount === 0) {
      throw new Error('Skill not found or unauthorized')
    }

    revalidatePath("/skills")
  } catch (error) {
    console.error('Error updating skill:', error)
    throw new Error('Failed to update skill')
  }
}

export async function deleteSkill(id: string) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  try {
    const skillsCollection = await getCollection('skills')
    const result = await skillsCollection.deleteOne({ _id: new ObjectId(id), user_id: userId })

    if (result.deletedCount === 0) {
      throw new Error('Skill not found or unauthorized')
    }

    revalidatePath("/skills")
  } catch (error) {
    console.error('Error deleting skill:', error)
    throw new Error('Failed to delete skill')
  }
}

export async function updateSkillStatus(id: string, learning_status: string) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  try {
    const skillsCollection = await getCollection('skills')
    const result = await skillsCollection.updateOne(
      { _id: new ObjectId(id), user_id: userId },
      {
        $set: {
          learning_status,
          updated_at: new Date(),
        }
      }
    )

    if (result.matchedCount === 0) {
      throw new Error('Skill not found or unauthorized')
    }

    revalidatePath("/skills")
  } catch (error) {
    console.error('Error updating skill status:', error)
    throw new Error('Failed to update skill status')
  }
}
