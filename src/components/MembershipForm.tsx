import React, { useState } from 'react';
import { X, Mail, User, MapPin, CreditCard, Send, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import emailjs from '@emailjs/browser';
import { useToast } from '@/hooks/use-toast';
import { differenceInYears } from 'date-fns';

interface MembershipFormProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: string;
}

const translations = {
  en: {
    title: 'Become a Member',
    subtitle: 'Join our exclusive cannabis social club',
    membershipInfo: 'A €20 donation is required for your first visit. Membership is valid for 1 year.',
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email Address',
    birthDate: 'Date of Birth',
    address: 'Address',
    dni: 'DNI/NIE (Optional)',
    submit: 'Send Application',
    cancel: 'Cancel',
    sending: 'Sending...',
    success: 'Application sent successfully! You will receive a confirmation email.',
    error: 'Error sending application. Please try again.',
    required: 'This field is required',
    ageError: 'You must be 18 years or older to join our club'
  },
  fr: {
    title: 'Devenir Membre',
    subtitle: 'Rejoignez notre club social de cannabis exclusif',
    membershipInfo: 'Une donation de 20€ est requise lors de votre première visite. L\'adhésion est valable pendant 1 an.',
    firstName: 'Prénom',
    lastName: 'Nom de famille',
    email: 'Adresse email',
    birthDate: 'Date de naissance',
    address: 'Adresse',
    dni: 'DNI/NIE (Facultatif)',
    submit: 'Envoyer la demande',
    cancel: 'Annuler',
    sending: 'Envoi en cours...',
    success: 'Demande envoyée avec succès ! Vous recevrez un email de confirmation.',
    error: 'Erreur lors de l\'envoi. Veuillez réessayer.',
    required: 'Ce champ est obligatoire',
    ageError: 'Vous devez avoir 18 ans ou plus pour rejoindre notre club'
  },
  es: {
    title: 'Hacerse Miembro',
    subtitle: 'Únete a nuestro exclusivo club social de cannabis',
    membershipInfo: 'Se requiere una donación de 20€ en tu primera visita. La membresía es válida por 1 año.',
    firstName: 'Nombre',
    lastName: 'Apellidos',
    email: 'Correo Electrónico',
    birthDate: 'Fecha de nacimiento',
    address: 'Dirección',
    dni: 'DNI/NIE (Opcional)',
    submit: 'Enviar Solicitud',
    cancel: 'Cancelar',
    sending: 'Enviando...',
    success: '¡Solicitud enviada con éxito! Recibirás un email de confirmación.',
    error: 'Error al enviar la solicitud. Por favor intenta de nuevo.',
    required: 'Este campo es obligatorio',
    ageError: 'Debes tener 18 años o más para unirte a nuestro club'
  }
};

const MembershipForm: React.FC<MembershipFormProps> = ({ isOpen, onClose, currentLang }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    birthDate: '',
    address: '',
    dni: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const texts = translations[currentLang as keyof typeof translations] || translations.en;

  // Initialize EmailJS
  React.useEffect(() => {
    emailjs.init('KvkBq5MOi9yxqNHmO');
  }, []);

  // Email validation function
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.birthDate || !formData.address) {
      toast({
        title: "Error",
        description: texts.required,
        variant: "destructive"
      });
      return;
    }

    // Email validation
    if (!isValidEmail(formData.email)) {
      toast({
        title: "Error",
        description: "Please enter a valid email address",
        variant: "destructive"
      });
      return;
    }

    // Age validation - must be 18 or older
    const birthDate = new Date(formData.birthDate);
    const age = differenceInYears(new Date(), birthDate);
    if (age < 18) {
      toast({
        title: "Error",
        description: texts.ageError,
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Send email to admin
      await emailjs.send(
        'service_277gty3',
        'template_6cd4fru',
        {
          // Variables standard EmailJS
          to_name: 'CSC Purple Mouse',
          from_name: `${formData.firstName} ${formData.lastName}`,
          from_email: formData.email,
          reply_to: formData.email,
          
          // Données du formulaire
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          birthDate: formData.birthDate,
          address: formData.address,
          dni: formData.dni || 'Non fourni',
          message: `Nouvelle demande d'adhésion de ${formData.firstName} ${formData.lastName}`,
        },
        'KvkBq5MOi9yxqNHmO' // Votre clé publique
      );

      // Send confirmation email to the member
      await emailjs.send(
        'service_277gty3',
        'template_o3lxon7', // Template d'auto-réponse
        {
          to_name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          firstName: formData.firstName,
          lastName: formData.lastName,
          birthDate: formData.birthDate,
          address: formData.address,
          dni: formData.dni || 'Non fourni',
        },
        'KvkBq5MOi9yxqNHmO'
      );

      toast({
        title: "Success",
        description: texts.success,
        variant: "default"
      });

      // Reset form and close
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        birthDate: '',
        address: '',
        dni: ''
      });
      onClose();
    } catch (error) {
      console.error('EmailJS error:', error);
      toast({
        title: "Error",
        description: texts.error,
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{texts.title}</h2>
            <p className="text-sm text-muted-foreground mt-1">{texts.subtitle}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="hover:bg-accent"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Membership Info */}
        <div className="px-6 pt-4">
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <p className="text-sm text-primary font-medium">
              ℹ️ {texts.membershipInfo}
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* First Name */}
          <div className="space-y-2">
            <Label htmlFor="firstName" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {texts.firstName} *
            </Label>
            <Input
              id="firstName"
              type="text"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              required
              className="w-full"
            />
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <Label htmlFor="lastName" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {texts.lastName} *
            </Label>
            <Input
              id="lastName"
              type="text"
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              required
              className="w-full"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              {texts.email} *
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              required
              className="w-full"
            />
          </div>

          {/* Birth Date */}
          <div className="space-y-2">
            <Label htmlFor="birthDate" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {texts.birthDate} *
            </Label>
            <Input
              id="birthDate"
              type="date"
              value={formData.birthDate}
              onChange={(e) => handleInputChange('birthDate', e.target.value)}
              required
              className="w-full"
              max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split('T')[0]}
            />
          </div>

          {/* Address */}
          <div className="space-y-2">
            <Label htmlFor="address" className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {texts.address} *
            </Label>
            <Textarea
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              required
              className="w-full min-h-[80px]"
            />
          </div>

          {/* DNI/NIE */}
          <div className="space-y-2">
            <Label htmlFor="dni" className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              {texts.dni}
            </Label>
            <Input
              id="dni"
              type="text"
              value={formData.dni}
              onChange={(e) => handleInputChange('dni', e.target.value)}
              className="w-full"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isSubmitting}
            >
              {texts.cancel}
            </Button>
            <Button
              type="submit"
              className="flex-1 flex items-center gap-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                  {texts.sending}
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  {texts.submit}
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MembershipForm;