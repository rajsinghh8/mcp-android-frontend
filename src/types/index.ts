export type Role='admin'|'user'; export type ProjectStatus='On track'|'At risk'|'Completed'; export type TaskStatus='Todo'|'In progress'|'Review'|'Done'; export type Priority='Low'|'Medium'|'High';
export interface User {id:string;name:string;email:string;password:string;role:Role;avatar?:string;active?:boolean}
export interface Project {id:string;name:string;description:string;status:ProjectStatus;progress:number;color:string;members:string[];dueDate:string;createdAt:string}
export interface Task {id:string;title:string;description:string;projectId:string;assigneeId:string;status:TaskStatus;priority:Priority;dueDate:string;createdAt:string}
export interface Notification {id:string;message:string;time:string;read:boolean;projectId?:string;taskId?:string}
