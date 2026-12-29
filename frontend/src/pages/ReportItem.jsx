import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

function ReportItem() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleCreateItem = async (formData) => {
    try {
      setIsSubmitting(true);
      setServerError('');
      await createItem(formData);
      setSuccessMessage(
        'Item report submitted successfully! Redirecting to Browse Items...'
      );
      setTimeout(() => {
        navigate('/browse');
      }, 1200);
    } catch (err) {
      setServerError(err.message || 'Failed to submit item report.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Report a Lost or Found Item</h1>
          <p className="page-subtitle">
            Provide accurate details so the item can be matched and returned
            quickly.
          </p>
        </div>
      </div>

      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}

      <ItemForm
        onSubmit={handleCreateItem}
        isSubmitting={isSubmitting}
        serverError={serverError}
      />
    </section>
  );
}

export default ReportItem;
