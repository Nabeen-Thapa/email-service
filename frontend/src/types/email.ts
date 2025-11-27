export interface EmailPayload {
  emails: string[];
  subject: string;
  message: string;
}


export interface EmailFieldsProps {
  emails: string[];
  onChange: (index: number, value: string) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
}
