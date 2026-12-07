import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Download,
  ExternalLink,
  FileDown,
  FileText,
  ImagePlus,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
  Printer,
  Share2,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  LAB_ASSETS,
  LAB_CONTACT,
  PRICE_LIST,
  type DeliveryMethod,
  type ServicePresetId,
} from '../data/laboratoryData';
import {
  generateRepairPdf,
  type GeneratedRepairPdfResult,
} from '../utils/generateRepairPdf';

interface RepairRequestFormProps {
  presetService: ServicePresetId;
  presetDelivery: DeliveryMethod;
  presetTrigger: number;
  onOpenConditions: () => void;
}

interface AttachedPhoto {
  id: string;
  file: File;
  previewUrl: string;
  name: string;
}

interface ProductItem {
  id: string;
  serviceType: ServicePresetId;
  canonModel: string;
  serialNumber: string;
  problemDescription: string;
  includedAccessories: string;
  photos: AttachedPhoto[];
}

interface ClientFormState {
  glsPdfConfirmed: boolean;
  fullNameOrCompany: string;
  address: string;
  city: string;
  postalCodeProvince: string;
  country: string;
  phone: string;
  altPhone: string;
  email: string;
  taxCodeOrVat: string;

  hasDifferentReturnAddress: boolean;
  returnNameOrCompany: string;
  returnAddress: string;
  returnCity: string;
  returnPostalCodeProvince: string;
  returnCountry: string;
  returnPhone: string;
  returnAltPhone: string;
  returnEmail: string;
  returnContactPerson: string;

  thresholdPreference: 'senza_preventivo' | 'preventivo_prima';
  acceptedConditions: boolean;
}

const createEmptyProduct = (serviceType: ServicePresetId = 'riparazione_preventivo'): ProductItem => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  serviceType,
  canonModel: '',
  serialNumber: '',
  problemDescription: '',
  includedAccessories: '',
  photos: [],
});

const INITIAL_CLIENT_STATE: ClientFormState = {
  glsPdfConfirmed: false,
  fullNameOrCompany: '',
  address: '',
  city: '',
  postalCodeProvince: '',
  country: 'Italia',
  phone: '',
  altPhone: '',
  email: '',
  taxCodeOrVat: '',

  hasDifferentReturnAddress: false,
  returnNameOrCompany: '',
  returnAddress: '',
  returnCity: '',
  returnPostalCodeProvince: '',
  returnCountry: 'Italia',
  returnPhone: '',
  returnAltPhone: '',
  returnEmail: '',
  returnContactPerson: '',

  thresholdPreference: 'senza_preventivo',
  acceptedConditions: false,
};

type ProductErrorMap = Record<string, Partial<Record<keyof ProductItem, string>>>;
type ClientErrorMap = Partial<Record<keyof ClientFormState, string>>;

const INPUT_BASE =
  'mt-1.5 h-11 w-full rounded-md border bg-[#0E1014] px-3.5 text-sm text-white placeholder-[#94A3B8] transition-colors focus:outline-none';

const SERVICE_SHORT_LABEL: Record<ServicePresetId, string> = {
  riparazione_preventivo: 'Riparazione',
  pulizia_full_frame: 'Pulizia sensore Full Frame (€ 50)',
  pulizia_apsc: 'Pulizia sensore APS-C (€ 40)',
  diagnosi_report: 'Diagnosi scatti ed errori (€ 20)',
};

export function RepairRequestForm({
  presetService,
  presetDelivery,
  presetTrigger,
  onOpenConditions,
}: RepairRequestFormProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>(presetDelivery);
  const [products, setProducts] = useState<ProductItem[]>(() => [
    createEmptyProduct(presetService),
  ]);
  const [activeProductIndex, setActiveProductIndex] = useState<number>(0);
  const [additionalMessage, setAdditionalMessage] = useState('');
  const [client, setClient] = useState<ClientFormState>(INITIAL_CLIENT_STATE);

  const [productErrors, setProductErrors] = useState<ProductErrorMap>({});
  const [clientErrors, setClientErrors] = useState<ClientErrorMap>({});
  const [generatedPdf, setGeneratedPdf] = useState<
    (GeneratedRepairPdfResult & { whatsappUrl: string; mailtoUrl: string }) | null
  >(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [shareNote, setShareNote] = useState<string | null>(null);

  useEffect(() => {
    if (presetTrigger > 0) {
      setDeliveryMethod(presetDelivery);
      setProducts((prev) => {
        if (prev.length === 0) return [createEmptyProduct(presetService)];
        return prev.map((item, idx) =>
          idx === 0 ? { ...item, serviceType: presetService } : item
        );
      });
      setActiveProductIndex(0);
      setCurrentStep(1);
    }
  }, [presetService, presetDelivery, presetTrigger]);

  const updateProductField = <K extends keyof ProductItem>(
    index: number,
    field: K,
    value: ProductItem[K]
  ) => {
    setProducts((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
    const prodId = products[index]?.id;
    if (prodId && productErrors[prodId]?.[field]) {
      setProductErrors((prev) => {
        const next = { ...prev };
        const itemErrs = { ...next[prodId] };
        delete itemErrs[field];
        if (Object.keys(itemErrs).length === 0) {
          delete next[prodId];
        } else {
          next[prodId] = itemErrs;
        }
        return next;
      });
    }
  };

  const handleAddPhotos = (index: number, files: FileList | null) => {
    if (!files || files.length === 0) return;
    const newPhotos: AttachedPhoto[] = Array.from(files)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, 6)
      .map((file) => ({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        name: file.name,
      }));

    if (newPhotos.length === 0) return;

    setProducts((prev) =>
      prev.map((item, idx) =>
        idx === index
          ? { ...item, photos: [...item.photos, ...newPhotos].slice(0, 6) }
          : item
      )
    );
  };

  const handleRemovePhoto = (productIndex: number, photoId: string) => {
    setProducts((prev) =>
      prev.map((item, idx) => {
        if (idx !== productIndex) return item;
        const target = item.photos.find((p) => p.id === photoId);
        if (target) URL.revokeObjectURL(target.previewUrl);
        return { ...item, photos: item.photos.filter((p) => p.id !== photoId) };
      })
    );
  };

  const updateClientField = <K extends keyof ClientFormState>(
    field: K,
    value: ClientFormState[K]
  ) => {
    setClient((prev) => ({ ...prev, [field]: value }));
    if (clientErrors[field]) {
      setClientErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // No minimum character limits — even "err01" is completely valid
  const validateSingleProduct = (
    product: ProductItem
  ): Partial<Record<keyof ProductItem, string>> => {
    const errs: Partial<Record<keyof ProductItem, string>> = {};
    if (!product.canonModel.trim()) {
      errs.canonModel = 'Inserisci il modello.';
    }
    if (!product.problemDescription.trim()) {
      errs.problemDescription = 'Inserisci il problema o il controllo richiesto.';
    }
    return errs;
  };

  const validateAllProducts = (): boolean => {
    const nextErrors: ProductErrorMap = {};
    let firstInvalidIdx = -1;

    products.forEach((product, idx) => {
      const errs = validateSingleProduct(product);
      if (Object.keys(errs).length > 0) {
        nextErrors[product.id] = errs;
        if (firstInvalidIdx === -1) firstInvalidIdx = idx;
      }
    });

    setProductErrors(nextErrors);
    if (firstInvalidIdx !== -1) {
      setActiveProductIndex(firstInvalidIdx);
      return false;
    }
    return true;
  };

  const handleAddProduct = () => {
    const current = products[activeProductIndex];
    if (current) {
      const errs = validateSingleProduct(current);
      if (Object.keys(errs).length > 0) {
        setProductErrors((prev) => ({ ...prev, [current.id]: errs }));
        return;
      }
    }
    const newProduct = createEmptyProduct('riparazione_preventivo');
    setProducts((prev) => [...prev, newProduct]);
    setActiveProductIndex(products.length);
  };

  const handleRemoveProduct = (index: number) => {
    if (products.length <= 1) return;
    const removed = products[index];
    removed.photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setProducts((prev) => prev.filter((_, idx) => idx !== index));
    setProductErrors((prev) => {
      const next = { ...prev };
      delete next[removed.id];
      return next;
    });
    setActiveProductIndex((prevIdx) => {
      if (prevIdx >= products.length - 1) return Math.max(0, products.length - 2);
      if (prevIdx > index) return prevIdx - 1;
      return prevIdx;
    });
  };

  const validateStep2 = (): boolean => {
    const errs: ClientErrorMap = {};
    if (!client.glsPdfConfirmed) {
      errs.glsPdfConfirmed =
        'Conferma di scaricare, stampare e inserire nel pacco il Modulo Invio Prodotto (PDF).';
    }
    if (!client.fullNameOrCompany.trim()) {
      errs.fullNameOrCompany = 'Inserisci Cognome e Nome oppure Società.';
    }
    if (!client.address.trim()) {
      errs.address = "Inserisci l'indirizzo.";
    }
    if (!client.city.trim()) {
      errs.city = 'Inserisci la città.';
    }
    if (!client.postalCodeProvince.trim()) {
      errs.postalCodeProvince = 'Inserisci C.A.P. / Prov.';
    }
    if (!client.country.trim()) {
      errs.country = 'Inserisci la nazione.';
    }
    if (!client.phone.trim()) {
      errs.phone = 'Inserisci un numero di telefono.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(client.email.trim())) {
      errs.email = 'Inserisci un indirizzo email valido.';
    }

    if (client.hasDifferentReturnAddress) {
      if (!client.returnNameOrCompany.trim()) {
        errs.returnNameOrCompany = 'Indica nominativo/società di riconsegna.';
      }
      if (!client.returnAddress.trim()) {
        errs.returnAddress = "Indica l'indirizzo di riconsegna.";
      }
      if (!client.returnCity.trim()) {
        errs.returnCity = 'Indica la città di riconsegna.';
      }
      if (!client.returnPostalCodeProvince.trim()) {
        errs.returnPostalCodeProvince = 'Indica C.A.P. / Prov di riconsegna.';
      }
    }

    setClientErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = (): boolean => {
    const errs: ClientErrorMap = {};
    if (!client.acceptedConditions) {
      errs.acceptedConditions = 'È necessario accettare le Condizioni Generali per procedere.';
    }
    setClientErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const triggerPdfDownload = (url: string, fileName: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const createAndDownloadOrderPdf = async (mode: DeliveryMethod) => {
    setIsGeneratingPdf(true);
    setPdfError(null);
    setShareNote(null);

    try {
      if (generatedPdf?.blobUrl) {
        URL.revokeObjectURL(generatedPdf.blobUrl);
      }

      const result = await generateRepairPdf({
        deliveryMethod: mode,
        products: products.map((p) => ({
          canonModel: p.canonModel,
          serialNumber: p.serialNumber,
          serviceLabel: SERVICE_SHORT_LABEL[p.serviceType],
          problemDescription: p.problemDescription,
          includedAccessories: p.includedAccessories,
          photos: p.photos.map((ph) => ({ file: ph.file, name: ph.name })),
        })),
        additionalMessage,
        client:
          mode === 'gls'
            ? {
                fullNameOrCompany: client.fullNameOrCompany,
                address: client.address,
                city: client.city,
                postalCodeProvince: client.postalCodeProvince,
                country: client.country,
                phone: client.phone,
                altPhone: client.altPhone,
                email: client.email,
                taxCodeOrVat: client.taxCodeOrVat,
                hasDifferentReturnAddress: client.hasDifferentReturnAddress,
                returnNameOrCompany: client.returnNameOrCompany,
                returnAddress: client.returnAddress,
                returnCity: client.returnCity,
                returnPostalCodeProvince: client.returnPostalCodeProvince,
                returnCountry: client.returnCountry,
                returnPhone: client.returnPhone,
                returnContactPerson: client.returnContactPerson,
                thresholdPreference: client.thresholdPreference,
              }
            : undefined,
      });

      const modelsSummary = products
        .map((p) => p.canonModel.trim())
        .filter(Boolean)
        .join(', ');
      const modeTitle =
        mode === 'sede' ? 'Consegna in sede' : 'Spedizione GLS';
      const subject = `Richiesta ${result.referenceCode} - ${modeTitle} - ${modelsSummary}`;
      const quickIntro = [
        `Buongiorno New Camera Service,`,
        `invio in allegato la scheda PDF (${result.fileName}) relativa alla richiesta ${result.referenceCode}.`,
        `Modalità: ${modeTitle}`,
        `Prodotti: ${modelsSummary}`,
        mode === 'gls' && client.fullNameOrCompany.trim()
          ? `Cliente: ${client.fullNameOrCompany.trim()}`
          : '',
      ]
        .filter(Boolean)
        .join('\n');

      const whatsappUrl = `${LAB_CONTACT.whatsappHref}?text=${encodeURIComponent(quickIntro)}`;
      const mailtoUrl = `mailto:${LAB_CONTACT.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(quickIntro)}`;

      triggerPdfDownload(result.blobUrl, result.fileName);

      setGeneratedPdf({
        ...result,
        whatsappUrl,
        mailtoUrl,
      });
    } catch {
      setPdfError(
        'Si è verificato un errore durante la generazione del PDF. Riprova o verifica le immagini allegate.'
      );
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleStep1Action = async () => {
    if (!validateAllProducts()) return;

    if (deliveryMethod === 'sede') {
      await createAndDownloadOrderPdf('sede');
      return;
    }

    setGeneratedPdf(null);
    setCurrentStep(2);
  };

  const handleStep2Next = () => {
    if (validateStep2()) {
      setCurrentStep(3);
    }
  };

  const handleFinalGlsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAllProducts()) {
      setCurrentStep(1);
      return;
    }
    if (!validateStep2()) {
      setCurrentStep(2);
      return;
    }
    if (!validateStep3()) {
      return;
    }

    await createAndDownloadOrderPdf('gls');
  };

  const handleNativeSharePdf = async () => {
    if (!generatedPdf) return;
    if (navigator.canShare && navigator.canShare({ files: [generatedPdf.file] })) {
      try {
        await navigator.share({
          title: `Richiesta Riparazione ${generatedPdf.referenceCode}`,
          text: `Scheda richiesta riparazione New Camera Service (${generatedPdf.referenceCode})`,
          files: [generatedPdf.file],
        });
      } catch {
        setShareNote('Condivisione annullata.');
      }
    } else {
      setShareNote(
        'Su questo browser utilizza i tasti WhatsApp o Email qui sotto e allega il PDF appena scaricato.'
      );
    }
  };

  const stepsForGls = [
    { step: 1, title: 'Prodotti e Consegna' },
    { step: 2, title: 'Dati Spedizione e PDF' },
    { step: 3, title: 'Riepilogo e Preventivo' },
  ] as const;

  return (
    <section
      id="richiesta-assistenza"
      className="border-b border-white/10 bg-[#0D0F13] py-16 text-white lg:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium text-[#DC2626]">Presa in carico laboratorio</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
            Richiesta riparazione e presa in carico.
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base"
          >
            Inserisci i dati del tuo prodotto fotografico, allega eventuali foto e genera la
            scheda PDF ordinata e pronta da inviare su WhatsApp o Email.
          </motion.p>
        </motion.div>

        {/* Stepper visible when GLS multi-step flow is active (matte technical panel) */}
        {deliveryMethod === 'gls' && (
          <div className="mt-8 grid grid-cols-3 gap-2 rounded-xl border border-white/12 bg-[#121418] p-1.5">
            {stepsForGls.map((item) => {
              const isCurrent = currentStep === item.step;
              const isCompleted = currentStep > item.step;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => {
                    if (item.step < currentStep) {
                      setCurrentStep(item.step);
                    } else if (item.step === 2 && validateAllProducts()) {
                      setCurrentStep(2);
                    } else if (
                      item.step === 3 &&
                      validateAllProducts() &&
                      validateStep2()
                    ) {
                      setCurrentStep(3);
                    }
                  }}
                  className={`flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-2 py-2 text-xs font-medium transition-all sm:px-3 ${
                    isCurrent
                      ? 'liquid-red-glass-btn text-white'
                      : isCompleted
                      ? 'bg-white/10 text-white hover:bg-white/15'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <span className="font-mono tabular-nums">0{item.step}.</span>
                  <span className="truncate">{item.title}</span>
                </button>
              );
            })}
          </div>
        )}

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={handleFinalGlsSubmit}
          noValidate
          className="mt-6 rounded-xl border border-white/12 bg-[#121418] p-5 shadow-xl sm:p-8"
        >
          {/* STEP 1: Canon Product(s) + Photos + Delivery Mode + Part 3 Additional Message */}
          {currentStep === 1 && (
            <div className="space-y-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-white">
                    1. Informazioni sul prodotto
                  </h3>
                  <span className="font-mono text-xs text-[#CBD5E1] tabular-nums">
                    {products.length} {products.length === 1 ? 'prodotto' : 'prodotti'}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <AnimatePresence initial={false}>
                    {products.map((product, index) => {
                      const isExpanded = index === activeProductIndex;
                      const errs = productErrors[product.id] ?? {};

                      if (!isExpanded) {
                        return (
                          <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                            className="flex items-center justify-between gap-3 rounded-md border border-white/14 bg-[#0E1014] px-4 py-3 transition-colors hover:border-white/30"
                          >
                            <button
                              type="button"
                              onClick={() => setActiveProductIndex(index)}
                              className="flex min-w-0 flex-1 items-center gap-3 text-left"
                            >
                              <span className="font-mono text-xs text-[#DC2626] tabular-nums shrink-0">
                                0{index + 1}.
                              </span>
                              <span className="truncate font-display text-sm font-semibold text-white">
                                {product.canonModel.trim() || `Prodotto ${index + 1}`}
                              </span>
                            </button>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => setActiveProductIndex(index)}
                                className="inline-flex min-h-[34px] items-center gap-1 rounded border border-white/15 px-2.5 py-1 text-xs text-[#E2E8F0] hover:bg-white/10 hover:text-white"
                              >
                                Modifica
                                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              {products.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveProduct(index)}
                                  aria-label={`Rimuovi ${product.canonModel || `prodotto ${index + 1}`}`}
                                  className="inline-flex h-[34px] w-[34px] items-center justify-center rounded border border-white/15 text-[#94A3B8] hover:border-[#F87171]/50 hover:text-[#F87171]"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </motion.div>
                        );
                      }

                      return (
                        <motion.div
                          key={product.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22 }}
                          className="rounded-md border border-white/18 bg-[#101318] p-4 sm:p-5"
                        >
                          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                            <span className="font-mono text-xs font-semibold text-[#DC2626] tabular-nums">
                              Prodotto 0{index + 1}
                            </span>
                            {products.length > 1 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveProduct(index)}
                                className="inline-flex items-center gap-1 text-xs text-[#94A3B8] hover:text-[#F87171]"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Rimuovi
                              </button>
                            )}
                          </div>

                          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor={`model-${product.id}`}
                                className="block text-xs font-medium text-[#E2E8F0]"
                              >
                                Modello *
                              </label>
                              <input
                                id={`model-${product.id}`}
                                type="text"
                                value={product.canonModel}
                                onChange={(e) =>
                                  updateProductField(index, 'canonModel', e.target.value)
                                }
                                placeholder="Es. EOS R5 / EF 24-70mm f/2.8L II"
                                className={`${INPUT_BASE} ${
                                  errs.canonModel
                                    ? 'border-[#F87171]'
                                    : 'border-white/15 focus:border-[#DC2626]'
                                }`}
                              />
                              {errs.canonModel && (
                                <p className="mt-1 text-xs text-[#F87171]">{errs.canonModel}</p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor={`serial-${product.id}`}
                                className="block text-xs font-medium text-[#E2E8F0]"
                              >
                                Numero di matricola
                              </label>
                              <input
                                id={`serial-${product.id}`}
                                type="text"
                                value={product.serialNumber}
                                onChange={(e) =>
                                  updateProductField(index, 'serialNumber', e.target.value)
                                }
                                placeholder="Riportato sul fondo o baionetta"
                                className={`${INPUT_BASE} border-white/15 focus:border-[#DC2626] font-mono`}
                              />
                            </div>

                            <div className="sm:col-span-2">
                              <label
                                htmlFor={`service-${product.id}`}
                                className="block text-xs font-medium text-[#E2E8F0]"
                              >
                                Tipo di intervento richiesto
                              </label>
                              <select
                                id={`service-${product.id}`}
                                value={product.serviceType}
                                onChange={(e) =>
                                  updateProductField(
                                    index,
                                    'serviceType',
                                    e.target.value as ServicePresetId
                                  )
                                }
                                className={`${INPUT_BASE} border-white/15 focus:border-[#DC2626]`}
                              >
                                {PRICE_LIST.map((item) => (
                                  <option key={item.id} value={item.id} className="bg-[#121418]">
                                    {item.title} ({item.priceLabel})
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div className="sm:col-span-2">
                              <label
                                htmlFor={`problem-${product.id}`}
                                className="block text-xs font-medium text-[#E2E8F0]"
                              >
                                Descrizione del problema *
                              </label>
                              <textarea
                                id={`problem-${product.id}`}
                                rows={3}
                                value={product.problemDescription}
                                onChange={(e) =>
                                  updateProductField(index, 'problemDescription', e.target.value)
                                }
                                placeholder="Es. err01, pulizia sensore, otturatore bloccato..."
                                className={`mt-1.5 w-full rounded-md border bg-[#0E1014] p-3 text-sm text-white placeholder-[#94A3B8] focus:outline-none ${
                                  errs.problemDescription
                                    ? 'border-[#F87171]'
                                    : 'border-white/15 focus:border-[#DC2626]'
                                }`}
                              />
                              {errs.problemDescription && (
                                <p className="mt-1 text-xs text-[#F87171]">
                                  {errs.problemDescription}
                                </p>
                              )}
                            </div>

                            <div className="sm:col-span-2">
                              <label
                                htmlFor={`accessories-${product.id}`}
                                className="block text-xs font-medium text-[#E2E8F0]"
                              >
                                Accessori inclusi (solo se collegati al problema)
                              </label>
                              <input
                                id={`accessories-${product.id}`}
                                type="text"
                                value={product.includedAccessories}
                                onChange={(e) =>
                                  updateProductField(index, 'includedAccessories', e.target.value)
                                }
                                placeholder="Non inviare batterie, memory card o cavi salvo se necessari"
                                className={`${INPUT_BASE} border-white/15 focus:border-[#DC2626]`}
                              />
                            </div>

                            {/* Photo Attachment per Product */}
                            <div className="sm:col-span-2">
                              <span className="block text-xs font-medium text-[#E2E8F0]">
                                Allega foto del prodotto o dell’errore (facoltativo)
                              </span>
                              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                                <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border border-white/20 bg-[#181C22] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#DC2626] hover:bg-[#232B3D]">
                                  <ImagePlus className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                                  <span>Carica foto</span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={(e) => {
                                      handleAddPhotos(index, e.target.files);
                                      e.target.value = '';
                                    }}
                                    className="sr-only"
                                  />
                                </label>
                                <span className="text-xs text-[#94A3B8]">
                                  Utili per mostrare graffi, errori sul display o difetti ottici
                                </span>
                              </div>

                              {product.photos.length > 0 && (
                                <div className="mt-3 flex flex-wrap gap-2.5">
                                  {product.photos.map((photo) => (
                                    <div
                                      key={photo.id}
                                      className="relative flex items-center gap-2 rounded-md border border-white/15 bg-[#0E1014] p-1.5 pr-7"
                                    >
                                      <img
                                        src={photo.previewUrl}
                                        alt={photo.name}
                                        className="h-10 w-10 rounded object-cover"
                                      />
                                      <span className="max-w-[120px] truncate text-xs text-[#CBD5E1]">
                                        {photo.name}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => handleRemovePhoto(index, photo.id)}
                                        aria-label={`Rimuovi ${photo.name}`}
                                        className="absolute right-1.5 top-1.5 rounded p-0.5 text-[#94A3B8] hover:text-white"
                                      >
                                        <X className="h-3.5 w-3.5" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={handleAddProduct}
                  className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-md border border-dashed border-white/25 bg-[#0E1014] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#DC2626] hover:bg-[#DC2626]/10"
                >
                  <Plus className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                  Aggiungi un altro prodotto
                </button>
              </div>

              {/* 2. Delivery Mode Selection */}
              <div className="border-t border-white/10 pt-6">
                <h3 className="font-display text-base font-semibold text-white">
                  2. Scegli la modalità di consegna
                </h3>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors ${
                      deliveryMethod === 'sede'
                        ? 'border-[#DC2626] bg-[#DC2626]/12'
                        : 'border-white/12 bg-[#0E1014] hover:border-white/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="sede"
                      checked={deliveryMethod === 'sede'}
                      onChange={() => {
                        setDeliveryMethod('sede');
                        setGeneratedPdf(null);
                      }}
                      className="mt-1 h-4 w-4 accent-[#DC2626]"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-white">
                        <MapPin className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                        Consegna di persona in sede
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                        {LAB_CONTACT.address}, {LAB_CONTACT.cityZip}. Procedendo verrà generato
                        il file PDF completo con foto da inviare su WhatsApp o Email.
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors ${
                      deliveryMethod === 'gls'
                        ? 'border-[#DC2626] bg-[#DC2626]/12'
                        : 'border-white/12 bg-[#0E1014] hover:border-white/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="gls"
                      checked={deliveryMethod === 'gls'}
                      onChange={() => {
                        setDeliveryMethod('gls');
                        setGeneratedPdf(null);
                      }}
                      className="mt-1 h-4 w-4 accent-[#DC2626]"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-white">
                        <Truck className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                        Spedizione con corriere GLS
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                        € 16,00 a tratta fino a 3 kg (assicurato € 1.500). Continua per inserire
                        i dati di spedizione e scaricare il modulo PDF.
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* 3. Additional Free Message Box */}
              <div className="border-t border-white/10 pt-6">
                <label
                  htmlFor="additionalMessage"
                  className="block font-display text-base font-semibold text-white"
                >
                  3. Messaggio aggiuntivo / Note (facoltativo)
                </label>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Spazio libero per descrivere meglio il problema, fare domande al laboratorio o
                  presentarti.
                </p>
                <textarea
                  id="additionalMessage"
                  rows={3}
                  value={additionalMessage}
                  onChange={(e) => setAdditionalMessage(e.target.value)}
                  placeholder="Scrivi qui eventuali dettagli aggiuntivi, domande o orari preferiti..."
                  className="mt-2.5 w-full rounded-md border border-white/15 bg-[#0E1014] p-3.5 text-sm text-white placeholder-[#94A3B8] focus:border-[#DC2626] focus:outline-none"
                />
              </div>

              <div className="flex justify-end border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={handleStep1Action}
                  disabled={isGeneratingPdf}
                  className="liquid-red-glass-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {isGeneratingPdf ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Generazione PDF...
                    </>
                  ) : deliveryMethod === 'sede' ? (
                    <>
                      <FileDown className="h-4 w-4" aria-hidden="true" />
                      Procedi e Genera PDF
                    </>
                  ) : (
                    <>
                      Continua alla Spedizione
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 (GLS ONLY): PDF Download + Client & Shipping Address */}
          {currentStep === 2 && deliveryMethod === 'gls' && (
            <div className="space-y-6">
              <div className="rounded-md border border-[#DC2626]/45 bg-[#24161A] p-5">
                <div className="flex items-start gap-3">
                  <Printer
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <h3 className="font-display text-sm font-semibold text-white">
                      Modulo obbligatorio da stampare e inserire nel pacco GLS
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#E2E8F0]">
                      Scarica il{' '}
                      <strong className="text-white">
                        Modulo Invio Prodotto in Riparazione (PDF)
                      </strong>
                      , stampalo, compilalo a{' '}
                      <strong className="text-white">lettere maiuscole</strong> e inseriscilo
                      all’interno del pacco che spedisci.
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={LAB_ASSETS.shippingFormPdf}
                        download="Modulo_Invio_Prodotto_NewCameraService.pdf"
                        onClick={() => updateClientField('glsPdfConfirmed', true)}
                        className="liquid-red-glass-btn inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Scarica Modulo PDF per il pacco
                      </a>
                      <a
                        href={LAB_ASSETS.shippingFormPdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-glass-button inline-flex min-h-[40px] items-center rounded-xl px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10"
                      >
                        Apri PDF
                      </a>
                    </div>

                    <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs text-[#F1F5F9]">
                      <input
                        type="checkbox"
                        checked={client.glsPdfConfirmed}
                        onChange={(e) => updateClientField('glsPdfConfirmed', e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#DC2626]"
                      />
                      <span>
                        Confermo di scaricare, stampare e inserire il Modulo PDF compilato nel
                        pacco. *
                      </span>
                    </label>
                    {clientErrors.glsPdfConfirmed && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-[#F87171]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {clientErrors.glsPdfConfirmed}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Dati Cliente e Ritiro / Riconsegna
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">I campi con * sono obbligatori.</p>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="fullNameOrCompany"
                      className="block text-xs font-medium text-[#E2E8F0]"
                    >
                      Cognome e Nome / Società *
                    </label>
                    <input
                      id="fullNameOrCompany"
                      type="text"
                      value={client.fullNameOrCompany}
                      onChange={(e) =>
                        updateClientField('fullNameOrCompany', e.target.value)
                      }
                      placeholder="Es. Rossi Marco / Studio Fotografico Srl"
                      className={`${INPUT_BASE} ${
                        clientErrors.fullNameOrCompany
                          ? 'border-[#F87171]'
                          : 'border-white/15 focus:border-[#DC2626]'
                      }`}
                    />
                    {clientErrors.fullNameOrCompany && (
                      <p className="mt-1 text-xs text-[#F87171]">
                        {clientErrors.fullNameOrCompany}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="address" className="block text-xs font-medium text-[#E2E8F0]">
                      Indirizzo *
                    </label>
                    <input
                      id="address"
                      type="text"
                      value={client.address}
                      onChange={(e) => updateClientField('address', e.target.value)}
                      placeholder="Via / Piazza e numero civico"
                      className={`${INPUT_BASE} ${
                        clientErrors.address
                          ? 'border-[#F87171]'
                          : 'border-white/15 focus:border-[#DC2626]'
                      }`}
                    />
                    {clientErrors.address && (
                      <p className="mt-1 text-xs text-[#F87171]">{clientErrors.address}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="city" className="block text-xs font-medium text-[#E2E8F0]">
                      Città *
                    </label>
                    <input
                      id="city"
                      type="text"
                      value={client.city}
                      onChange={(e) => updateClientField('city', e.target.value)}
                      placeholder="Es. Milano"
                      className={`${INPUT_BASE} ${
                        clientErrors.city
                          ? 'border-[#F87171]'
                          : 'border-white/15 focus:border-[#DC2626]'
                      }`}
                    />
                    {clientErrors.city && (
                      <p className="mt-1 text-xs text-[#F87171]">{clientErrors.city}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="postalCodeProvince"
                      className="block text-xs font-medium text-[#E2E8F0]"
                    >
                      C.A.P. / Prov *
                    </label>
                    <input
                      id="postalCodeProvince"
                      type="text"
                      value={client.postalCodeProvince}
                      onChange={(e) =>
                        updateClientField('postalCodeProvince', e.target.value)
                      }
                      placeholder="Es. 20121 MI"
                      className={`${INPUT_BASE} ${
                        clientErrors.postalCodeProvince
                          ? 'border-[#F87171]'
                          : 'border-white/15 focus:border-[#DC2626]'
                      }`}
                    />
                    {clientErrors.postalCodeProvince && (
                      <p className="mt-1 text-xs text-[#F87171]">
                        {clientErrors.postalCodeProvince}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="country" className="block text-xs font-medium text-[#E2E8F0]">
                      Nazione *
                    </label>
                    <input
                      id="country"
                      type="text"
                      value={client.country}
                      onChange={(e) => updateClientField('country', e.target.value)}
                      className={`${INPUT_BASE} ${
                        clientErrors.country
                          ? 'border-[#F87171]'
                          : 'border-white/15 focus:border-[#DC2626]'
                      }`}
                    />
                    {clientErrors.country && (
                      <p className="mt-1 text-xs text-[#F87171]">{clientErrors.country}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-medium text-[#E2E8F0]">
                      Numero di telefono *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={client.phone}
                      onChange={(e) => updateClientField('phone', e.target.value)}
                      placeholder="Es. +39 333 123 4567"
                      className={`${INPUT_BASE} ${
                        clientErrors.phone
                          ? 'border-[#F87171]'
                          : 'border-white/15 focus:border-[#DC2626]'
                      }`}
                    />
                    {clientErrors.phone && (
                      <p className="mt-1 text-xs text-[#F87171]">{clientErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="altPhone" className="block text-xs font-medium text-[#E2E8F0]">
                      Telefono alternativo
                    </label>
                    <input
                      id="altPhone"
                      type="tel"
                      value={client.altPhone}
                      onChange={(e) => updateClientField('altPhone', e.target.value)}
                      placeholder="Facoltativo"
                      className={`${INPUT_BASE} border-white/15 focus:border-[#DC2626]`}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-[#E2E8F0]">
                      E-mail *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={client.email}
                      onChange={(e) => updateClientField('email', e.target.value)}
                      placeholder="nome@esempio.it"
                      className={`${INPUT_BASE} ${
                        clientErrors.email
                          ? 'border-[#F87171]'
                          : 'border-white/15 focus:border-[#DC2626]'
                      }`}
                    />
                    {clientErrors.email && (
                      <p className="mt-1 text-xs text-[#F87171]">{clientErrors.email}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="taxCodeOrVat"
                      className="block text-xs font-medium text-[#E2E8F0]"
                    >
                      Cod. Fisc. / Part. IVA
                    </label>
                    <input
                      id="taxCodeOrVat"
                      type="text"
                      value={client.taxCodeOrVat}
                      onChange={(e) => updateClientField('taxCodeOrVat', e.target.value)}
                      placeholder="Per fatturazione o ricevuta"
                      className={`${INPUT_BASE} border-white/15 focus:border-[#DC2626]`}
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-white">
                  <input
                    type="checkbox"
                    checked={client.hasDifferentReturnAddress}
                    onChange={(e) =>
                      updateClientField('hasDifferentReturnAddress', e.target.checked)
                    }
                    className="h-4 w-4 accent-[#DC2626]"
                  />
                  Indirizzo di spedizione / riconsegna diverso da quello indicato sopra
                </label>

                {client.hasDifferentReturnAddress && (
                  <div className="mt-4 grid grid-cols-1 gap-4 rounded-md border border-white/12 bg-[#0E1014] p-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="returnNameOrCompany"
                        className="block text-xs font-medium text-[#E2E8F0]"
                      >
                        Cognome e Nome / Società (Spedizione) *
                      </label>
                      <input
                        id="returnNameOrCompany"
                        type="text"
                        value={client.returnNameOrCompany}
                        onChange={(e) =>
                          updateClientField('returnNameOrCompany', e.target.value)
                        }
                        className={`${INPUT_BASE} ${
                          clientErrors.returnNameOrCompany
                            ? 'border-[#F87171]'
                            : 'border-white/15 focus:border-[#DC2626]'
                        }`}
                      />
                      {clientErrors.returnNameOrCompany && (
                        <p className="mt-1 text-xs text-[#F87171]">
                          {clientErrors.returnNameOrCompany}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="returnAddress"
                        className="block text-xs font-medium text-[#E2E8F0]"
                      >
                        Indirizzo di riconsegna *
                      </label>
                      <input
                        id="returnAddress"
                        type="text"
                        value={client.returnAddress}
                        onChange={(e) => updateClientField('returnAddress', e.target.value)}
                        className={`${INPUT_BASE} ${
                          clientErrors.returnAddress
                            ? 'border-[#F87171]'
                            : 'border-white/15 focus:border-[#DC2626]'
                        }`}
                      />
                      {clientErrors.returnAddress && (
                        <p className="mt-1 text-xs text-[#F87171]">
                          {clientErrors.returnAddress}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="returnCity"
                        className="block text-xs font-medium text-[#E2E8F0]"
                      >
                        Città *
                      </label>
                      <input
                        id="returnCity"
                        type="text"
                        value={client.returnCity}
                        onChange={(e) => updateClientField('returnCity', e.target.value)}
                        className={`${INPUT_BASE} ${
                          clientErrors.returnCity
                            ? 'border-[#F87171]'
                            : 'border-white/15 focus:border-[#DC2626]'
                        }`}
                      />
                      {clientErrors.returnCity && (
                        <p className="mt-1 text-xs text-[#F87171]">
                          {clientErrors.returnCity}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="returnPostalCodeProvince"
                        className="block text-xs font-medium text-[#E2E8F0]"
                      >
                        C.A.P. / Prov *
                      </label>
                      <input
                        id="returnPostalCodeProvince"
                        type="text"
                        value={client.returnPostalCodeProvince}
                        onChange={(e) =>
                          updateClientField('returnPostalCodeProvince', e.target.value)
                        }
                        className={`${INPUT_BASE} ${
                          clientErrors.returnPostalCodeProvince
                            ? 'border-[#F87171]'
                            : 'border-white/15 focus:border-[#DC2626]'
                        }`}
                      />
                      {clientErrors.returnPostalCodeProvince && (
                        <p className="mt-1 text-xs text-[#F87171]">
                          {clientErrors.returnPostalCodeProvince}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="returnContactPerson"
                        className="block text-xs font-medium text-[#E2E8F0]"
                      >
                        Persona di riferimento
                      </label>
                      <input
                        id="returnContactPerson"
                        type="text"
                        value={client.returnContactPerson}
                        onChange={(e) =>
                          updateClientField('returnContactPerson', e.target.value)
                        }
                        className={`${INPUT_BASE} border-white/15 focus:border-[#DC2626]`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="returnPhone"
                        className="block text-xs font-medium text-[#E2E8F0]"
                      >
                        Telefono destinatario
                      </label>
                      <input
                        id="returnPhone"
                        type="tel"
                        value={client.returnPhone}
                        onChange={(e) => updateClientField('returnPhone', e.target.value)}
                        className={`${INPUT_BASE} border-white/15 focus:border-[#DC2626]`}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setClientErrors({});
                    setCurrentStep(1);
                  }}
                  className="liquid-glass-button inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Indietro
                </button>

                <button
                  type="button"
                  onClick={handleStep2Next}
                  className="liquid-red-glass-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white"
                >
                  Continua al Riepilogo
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 (GLS ONLY): Summary + Quote Management + Final PDF Generation */}
          {currentStep === 3 && deliveryMethod === 'gls' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Riepilogo dei dati inseriti
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Verifica i prodotti e l’indirizzo prima di generare la scheda PDF completa da
                  inviare su WhatsApp o Email.
                </p>

                <div className="mt-4 space-y-4">
                  <div className="rounded-md border border-white/12 bg-[#0E1014] p-4">
                    <div className="text-xs font-semibold text-[#DC2626]">
                      Prodotti ({products.length})
                    </div>
                    <ul className="mt-2.5 divide-y divide-white/10 text-xs sm:text-sm">
                      {products.map((p, idx) => (
                        <li key={p.id} className="py-2.5 first:pt-0 last:pb-0">
                          <div className="font-semibold text-white">
                            0{idx + 1}. {p.canonModel}{' '}
                            <span className="font-normal text-[#94A3B8]">
                              — {SERVICE_SHORT_LABEL[p.serviceType]}
                            </span>
                          </div>
                          {p.serialNumber && (
                            <div className="mt-0.5 font-mono text-xs text-[#94A3B8]">
                              Matricola: {p.serialNumber}
                            </div>
                          )}
                          <div className="mt-1 text-xs text-[#E2E8F0]">{p.problemDescription}</div>
                          {p.includedAccessories && (
                            <div className="mt-1 text-xs text-[#94A3B8]">
                              Accessori: {p.includedAccessories}
                            </div>
                          )}
                          {p.photos.length > 0 && (
                            <div className="mt-1 text-xs text-[#CBD5E1]">
                              Foto allegate: {p.photos.map((ph) => ph.name).join(', ')}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-md border border-white/12 bg-[#0E1014] p-4 text-xs sm:text-sm">
                    <div className="text-xs font-semibold text-[#DC2626]">
                      Cliente & Spedizione GLS
                    </div>
                    <div className="mt-2 space-y-1 text-[#E2E8F0]">
                      <div className="font-semibold text-white">{client.fullNameOrCompany}</div>
                      <div>
                        {client.address}, {client.postalCodeProvince} {client.city} ({client.country})
                      </div>
                      <div className="font-mono text-xs text-[#CBD5E1]">
                        {client.phone} · {client.email}
                        {client.taxCodeOrVat ? ` · ${client.taxCodeOrVat}` : ''}
                      </div>
                      {client.hasDifferentReturnAddress && (
                        <div className="mt-2 border-t border-white/10 pt-2 text-xs text-[#CBD5E1]">
                          Riconsegna diversa: {client.returnNameOrCompany},{' '}
                          {client.returnAddress}, {client.returnPostalCodeProvince}{' '}
                          {client.returnCity}
                        </div>
                      )}
                      {additionalMessage.trim() && (
                        <div className="mt-2 border-t border-white/10 pt-2 text-xs text-[#CBD5E1]">
                          Messaggio cliente: {additionalMessage.trim()}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h4 className="font-display text-sm font-semibold text-white">
                  Gestione preventivo riparazione
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label
                    className={`flex cursor-pointer items-start gap-2.5 rounded-md border p-4 text-xs ${
                      client.thresholdPreference === 'senza_preventivo'
                        ? 'border-[#DC2626] bg-[#DC2626]/12 text-white'
                        : 'border-white/12 bg-[#0E1014] text-[#CBD5E1]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="thresholdPreference"
                      value="senza_preventivo"
                      checked={client.thresholdPreference === 'senza_preventivo'}
                      onChange={() =>
                        updateClientField('thresholdPreference', 'senza_preventivo')
                      }
                      className="mt-0.5 h-4 w-4 accent-[#DC2626]"
                    />
                    <span>
                      <strong className="block text-white">Senza preventivo</strong>
                      <span className="mt-0.5 block text-[#94A3B8]">
                        Procedi senza preavviso fino a € 100,00 IVA inclusa.
                      </span>
                    </span>
                  </label>

                  <label
                    className={`flex cursor-pointer items-start gap-2.5 rounded-md border p-4 text-xs ${
                      client.thresholdPreference === 'preventivo_prima'
                        ? 'border-[#DC2626] bg-[#DC2626]/12 text-white'
                        : 'border-white/12 bg-[#0E1014] text-[#CBD5E1]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="thresholdPreference"
                      value="preventivo_prima"
                      checked={client.thresholdPreference === 'preventivo_prima'}
                      onChange={() =>
                        updateClientField('thresholdPreference', 'preventivo_prima')
                      }
                      className="mt-0.5 h-4 w-4 accent-[#DC2626]"
                    />
                    <span className="font-semibold text-white">
                      Preventivo prima di eseguire qualsiasi intervento
                    </span>
                  </label>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#E2E8F0]">
                  <input
                    type="checkbox"
                    checked={client.acceptedConditions}
                    onChange={(e) =>
                      updateClientField('acceptedConditions', e.target.checked)
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#DC2626]"
                  />
                  <span>
                    Dichiaro di aver letto e accettato le{' '}
                    <button
                      type="button"
                      onClick={onOpenConditions}
                      className="font-semibold text-white underline decoration-[#DC2626] underline-offset-2 hover:text-[#DC2626]"
                    >
                      Condizioni Generali di Assistenza
                    </button>
                    . *
                  </span>
                </label>
                {clientErrors.acceptedConditions && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#F87171]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {clientErrors.acceptedConditions}
                  </p>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setClientErrors({});
                    setCurrentStep(2);
                  }}
                  className="liquid-glass-button inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Indietro
                </button>

                <button
                  type="submit"
                  disabled={isGeneratingPdf}
                  className="liquid-red-glass-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-7 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {isGeneratingPdf ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Generazione PDF...
                    </>
                  ) : (
                    <>
                      <FileDown className="h-4 w-4" aria-hidden="true" />
                      Procedi e Genera PDF
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {pdfError && (
            <div
              role="alert"
              className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#F87171]/40 bg-[#2A1215] p-4 text-xs text-[#FECACA]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-[#F87171]" aria-hidden="true" />
              <span>{pdfError}</span>
            </div>
          )}

          {/* Generated PDF Confirmation & Send Options (WhatsApp / Email / Native Share) */}
          {generatedPdf && (
            <div
              role="status"
              className="liquid-glass-surface mt-8 rounded-2xl border-emerald-400/35 p-5 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="w-full min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-white">
                      Scheda PDF generata e pronta per l’invio
                    </h4>
                    <span className="font-mono text-xs font-semibold text-emerald-400 tabular-nums">
                      Rif. {generatedPdf.referenceCode}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#E2E8F0]">
                    Il file{' '}
                    <strong className="font-mono text-white">{generatedPdf.fileName}</strong>{' '}
                    completo di tutti i dati
                    {generatedPdf.photoCount > 0
                      ? ` e di ${generatedPdf.photoCount} foto allegate`
                      : ''}{' '}
                    è stato scaricato sul tuo dispositivo. Inviacelo subito tramite WhatsApp o
                    Email:
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={generatedPdf.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#25D366]/55 bg-[#25D366]/20 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(37,211,102,0.22)] transition-all hover:bg-[#25D366]/35 hover:shadow-[0_0_26px_rgba(37,211,102,0.42)]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                      Invia su WhatsApp
                    </a>

                    <a
                      href={generatedPdf.mailtoUrl}
                      className="liquid-red-glass-btn inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Invia tramite Email
                    </a>

                    <button
                      type="button"
                      onClick={handleNativeSharePdf}
                      className="liquid-glass-button inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-white hover:bg-white/10"
                    >
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Condividi PDF
                    </button>

                    <a
                      href={generatedPdf.blobUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#E2E8F0] hover:bg-white/10 hover:text-white"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
                      Apri PDF
                      <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                    </a>

                    <a
                      href={generatedPdf.blobUrl}
                      download={generatedPdf.fileName}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#E2E8F0] hover:bg-white/10 hover:text-white"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Scarica di nuovo
                    </a>
                  </div>

                  {shareNote && (
                    <p className="mt-2.5 text-xs text-[#FCD34D]">{shareNote}</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </motion.form>
      </div>
    </section>
  );
}
