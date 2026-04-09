'use client';

import { useState } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export default function QuoteGenerator() {
  const [clientName, setClientName] = useState('');
  const [city, setCity] = useState('');
  const [serviceDescription, setServiceDescription] = useState('');
  const [materials, setMaterials] = useState('');
  const [laborCost, setLaborCost] = useState('');
  const [materialCost, setMaterialCost] = useState('');
  const [documentId, setDocumentId] = useState('');
  const [materialUnit, setMaterialUnit] = useState('m²');
  const [deadline, setDeadline] = useState('');
  const [validity, setValidity] = useState('');
  const [observations, setObservations] = useState('');
  const [logo, setLogo] = useState<string | null>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const formatCurrency = (value: string | number) => {
    const num = typeof value === 'string' ? parseFloat(value) || 0 : value;
    return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    
    // Logo
    if (logo) {
      doc.addImage(logo, 'PNG', 85, 5, 40, 40);
    }

    // Header
    doc.setFontSize(20);
    doc.text('RQB - Orçamento Profissional', 105, 50, { align: 'center' });
    doc.setFontSize(12);
    doc.text('Rapidez, Qualidade e Resultados', 105, 60, { align: 'center' });
    
    // Company Info
    doc.setFontSize(10);
    doc.text('RAIMUNDO NONATO QUEIROS ALVES | CNPJ: 61.189.176/0001-28', 105, 70, { align: 'center' });
    doc.text('Contato: (88) 9 9677-9445', 105, 75, { align: 'center' });

    // Client Info
    doc.setFontSize(12);
    doc.text(`Cliente: ${clientName}`, 20, 90);
    doc.text(`CNPJ/CPF: ${documentId}`, 20, 95);
    doc.text(`Local: ${city}`, 20, 100);
    doc.textWithLink('VEJA NO MAPA', 20, 105, { url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(city)}` });

    // Service Description
    doc.text('Descrição do Serviço:', 20, 115);
    doc.setFontSize(10);
    doc.text(serviceDescription, 20, 125);

    // Observations
    doc.setFontSize(12);
    doc.text('Observações:', 20, 140);
    doc.setFontSize(10);
    doc.text(observations, 20, 150);

    // Table
    (doc as any).autoTable({
      startY: 165,
      head: [['Item', 'Detalhes', 'Valor (R$)']],
      body: [
        ['Subtotal Materiais', materialUnit, formatCurrency(materialCost)],
        ['Subtotal Mão de Obra', '-', formatCurrency(laborCost)],
        ['VALOR TOTAL FINAL', '', formatCurrency((parseFloat(materialCost) || 0) + (parseFloat(laborCost) || 0))],
      ],
    });

    // Footer
    const finalY = (doc as any).lastAutoTable.finalY + 20;
    doc.setFontSize(10);
    doc.text(`Prazo de execução: ${deadline}`, 20, finalY);
    doc.text(`Validade da proposta: ${validity}`, 20, finalY + 10);
    doc.text('RQB - Rapidez, Qualidade e Resultados', 105, 280, { align: 'center' });
    doc.text('Desenvolvido por: Automações Comerciais Integradas! 2026', 105, 290, { align: 'center' });

    doc.save(`Orcamento_${clientName}.pdf`);
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700">Logo da Empresa</label>
            <input type="file" accept="image/*" onChange={handleLogoUpload} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
        </div>
        <input className="border p-2 rounded" placeholder="Nome do Cliente" value={clientName} onChange={(e) => setClientName(e.target.value)} />
        <input className="border p-2 rounded" placeholder="CNPJ ou CPF (Obrigatório)" required value={documentId} onChange={(e) => setDocumentId(e.target.value)} />
        <input className="border p-2 rounded" placeholder="Cidade/UF" value={city} onChange={(e) => setCity(e.target.value)} />
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(city)}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline p-2">VEJA NO MAPA</a>
        <textarea className="border p-2 rounded col-span-2" placeholder="Descrição do Serviço" value={serviceDescription} onChange={(e) => setServiceDescription(e.target.value)} />
        
        <div className="flex gap-2">
            <input className="border p-2 rounded flex-grow" placeholder="Custo Materiais (R$)" type="number" value={materialCost} onChange={(e) => setMaterialCost(e.target.value)} />
            <select className="border p-2 rounded" value={materialUnit} onChange={(e) => setMaterialUnit(e.target.value)}>
                <option value="m²">m²</option>
                <option value="unidade">unidade</option>
            </select>
        </div>
        <input className="border p-2 rounded" placeholder="Custo Mão de Obra (R$)" type="number" value={laborCost} onChange={(e) => setLaborCost(e.target.value)} />
        
        <input className="border p-2 rounded" placeholder="Prazo de execução" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
        <input className="border p-2 rounded" placeholder="Validade da proposta" value={validity} onChange={(e) => setValidity(e.target.value)} />
        <textarea className="border p-2 rounded col-span-2" placeholder="Observações" value={observations} onChange={(e) => setObservations(e.target.value)} />
      </div>
      <button className="bg-blue-600 text-white px-6 py-2 rounded mt-6 w-full" onClick={generatePDF}>Gerar PDF</button>
    </div>
  );
}
