export interface Goal {
  id: string
  parentId: string | null
  title: string
  desc: string
  due: string // ISO yyyy-mm-dd, or '' when unset
  created: string // ISO yyyy-mm-dd
  progress: number // 0-100
  x: number
  y: number
}
