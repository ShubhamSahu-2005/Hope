import { ObjectId } from 'mongodb'

export interface Job {
  _id?: ObjectId
  user_id: string
  title: string
  company: string
  description?: string
  status: string
  location?: string
  salary_range?: string
  job_url?: string
  applied_date: Date
  updated_at: Date
  notes?: string
}

export interface Skill {
  _id?: ObjectId
  user_id: string
  name: string
  category?: string
  description?: string
  proficiency_level: string
  learning_status: string
  started_date: Date
  updated_at: Date
  resources?: string
  notes?: string
}

// Helper function to convert MongoDB document to Job type
export function mongoToJob(doc: any): Job {
  return {
    _id: doc._id,
    user_id: doc.user_id,
    title: doc.title,
    company: doc.company,
    description: doc.description || null,
    status: doc.status,
    location: doc.location || null,
    salary_range: doc.salary_range || null,
    job_url: doc.job_url || null,
    applied_date: doc.applied_date,
    updated_at: doc.updated_at,
    notes: doc.notes || null,
  }
}

// Helper function to convert MongoDB document to Skill type
export function mongoToSkill(doc: any): Skill {
  return {
    _id: doc._id,
    user_id: doc.user_id,
    name: doc.name,
    category: doc.category || null,
    description: doc.description || null,
    proficiency_level: doc.proficiency_level,
    learning_status: doc.learning_status,
    started_date: doc.started_date,
    updated_at: doc.updated_at,
    resources: doc.resources || null,
    notes: doc.notes || null,
  }
}
