export interface FormConfig {
  title: string;
  description?: string;
  fields: FieldConfig[];
  submitText: string;
  danger?: boolean;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password';
  placeholder: string;
}