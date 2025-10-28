"use server"

import { getCollection } from "@/lib/db"
import { auth } from "@clerk/nextjs/server"
import { revalidatePath } from "next/cache"
import { ObjectId } from "mongodb"

export type Job = {
  id: string
  user_id: string
  title: string
  company: string
  description: string | null
  status: string
  location: string | null
  salary_range: string | null
  job_url: string | null
  applied_date: Date
  updated_at: Date
  notes: string | null
}

export async function getJobs(): Promise<Job[]> {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  try {
    const jobsCollection = await getCollection('jobs')
    const jobs = await jobsCollection
      .find({ user_id: userId })
      .sort({ applied_date: -1 })
      .toArray()

    return jobs.map(job => ({
      id: job._id.toString(),
      user_id: job.user_id,
      title: job.title,
      company: job.company,
      description: job.description || null,
      status: job.status,
      location: job.location || null,
      salary_range: job.salary_range || null,
      job_url: job.job_url || null,
      applied_date: job.applied_date,
      updated_at: job.updated_at,
      notes: job.notes || null,
    }))
  } catch (error) {
    console.error('Error fetching jobs:', error)
    throw new Error('Failed to fetch jobs')
  }
}

export async function createJob(formData: FormData) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  const title = formData.get("title") as string
  const company = formData.get("company") as string
  const description = formData.get("description") as string
  const status = formData.get("status") as string
  const location = formData.get("location") as string
  const salary_range = formData.get("salary_range") as string
  const job_url = formData.get("job_url") as string
  const notes = formData.get("notes") as string

  try {
    const jobsCollection = await getCollection('jobs')
    await jobsCollection.insertOne({
      user_id: userId,
      title,
      company,
      description: description || null,
      status,
      location: location || null,
      salary_range: salary_range || null,
      job_url: job_url || null,
      applied_date: new Date(),
      updated_at: new Date(),
      notes: notes || null,
    })

    revalidatePath("/jobs")
  } catch (error) {
    console.error('Error creating job:', error)
    throw new Error('Failed to create job')
  }
}

export async function updateJob(id: string, formData: FormData) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  const title = formData.get("title") as string
  const company = formData.get("company") as string
  const description = formData.get("description") as string
  const status = formData.get("status") as string
  const location = formData.get("location") as string
  const salary_range = formData.get("salary_range") as string
  const job_url = formData.get("job_url") as string
  const notes = formData.get("notes") as string

  try {
    const jobsCollection = await getCollection('jobs')
    const result = await jobsCollection.updateOne(
      { _id: new ObjectId(id), user_id: userId },
      {
        $set: {
          title,
          company,
          description: description || null,
          status,
          location: location || null,
          salary_range: salary_range || null,
          job_url: job_url || null,
          notes: notes || null,
          updated_at: new Date(),
        }
      }
    )

    if (result.matchedCount === 0) {
      throw new Error('Job not found or unauthorized')
    }

    revalidatePath("/jobs")
  } catch (error) {
    console.error('Error updating job:', error)
    throw new Error('Failed to update job')
  }
}

export async function deleteJob(id: string) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  try {
    const jobsCollection = await getCollection('jobs')
    const result = await jobsCollection.deleteOne({ _id: new ObjectId(id), user_id: userId })

    if (result.deletedCount === 0) {
      throw new Error('Job not found or unauthorized')
    }

    revalidatePath("/jobs")
  } catch (error) {
    console.error('Error deleting job:', error)
    throw new Error('Failed to delete job')
  }
}

export async function updateJobStatus(id: string, status: string) {
  const { userId } = await auth()
  if (!userId) throw new Error("Unauthorized")

  try {
    const jobsCollection = await getCollection('jobs')
    const result = await jobsCollection.updateOne(
      { _id: new ObjectId(id), user_id: userId },
      {
        $set: {
          status,
          updated_at: new Date(),
        }
      }
    )

    if (result.matchedCount === 0) {
      throw new Error('Job not found or unauthorized')
    }

    revalidatePath("/jobs")
  } catch (error) {
    console.error('Error updating job status:', error)
    throw new Error('Failed to update job status')
  }
}
