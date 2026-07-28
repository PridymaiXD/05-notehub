import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { createNote, type CreateNotePayload } from '../../services/noteService';
import css from './NoteForm.module.css';

interface NoteFormProps {
  onClose: () => void;
}

const validationSchema = Yup.object({
  title: Yup.string().min(3).max(50).required('Required'),
  content: Yup.string().max(500),
  tag: Yup.string().oneOf(['Work', 'Personal', 'Meeting', 'Shopping', 'Todo']).required('Required'),
});

const initialValues: CreateNotePayload = {
  title: '',
  content: '',
  tag: 'Work',
};

export default function NoteForm({ onClose }: NoteFormProps) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      onClose();
    },
  });

  const handleSubmit = (values: CreateNotePayload) => {
    mutation.mutate(values);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}> 

<div className={css.actions}>
    <button type="button" onClick={onClose} className={css.cancelBtn}>
      Cancel
    </button>
    
    <button type="submit" disabled={mutation.isPending}>
      {mutation.isPending ? 'Creating...' : 'Create Note'}
    </button>
  </div>
</Form>
    </Formik>
  );
}