import { AlertTriangle, X } from 'lucide-react';

const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message, type = 'danger' }) => {
  if (!isOpen) return null;

  const colors = {
    danger: {
      bg: 'bg-red-100 dark:bg-red-900/20',
      border: 'border-red-200 dark:border-red-800',
      button: 'bg-red-500 hover:bg-red-600',
      icon: 'text-red-500',
    },
    warning: {
      bg: 'bg-yellow-100 dark:bg-yellow-900/20',
      border: 'border-yellow-200 dark:border-yellow-800',
      button: 'bg-yellow-500 hover:bg-yellow-600',
      icon: 'text-yellow-500',
    },
  };

  const colorScheme = colors[type] || colors.danger;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full border ${colorScheme.border}`}>
        <div className="flex justify-between items-center p-6 border-b dark:border-gray-700">
          <div className="flex items-center gap-3">
            <AlertTriangle className={colorScheme.icon} size={24} />
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">{title}</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6">
          <p className="text-gray-600 dark:text-gray-300">{message}</p>
        </div>
        
        <div className="flex gap-3 p-6 pt-0">
          <button
            onClick={onConfirm}
            className={`flex-1 ${colorScheme.button} text-white py-2 rounded-lg transition-all transform hover:scale-105 font-semibold`}
          >
            Confirm
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-all font-semibold"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
