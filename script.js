// Constantes y variables globales  https://meek-lily-645e37.netlify.app/
let db = [];
let imageDataURLs = [];

// 1. DECLARACIÓN DE LA CONSTANTE DEL LOGO (UBICACIÓN SOLICITADA)
const logoBase64 = 'data:image/png;base64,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';
// --- CONSTANTES PARA CONFIGURACIÓN DE PDF (INSERTAR AQUÍ) ---
const PAGE_WIDTH = 210; // Ancho A4 en mm
const MARGIN_LEFT = 10;
const MARGIN_RIGHT = 10;
const MARGIN_TOP_RESERVED = 38; // 38mm reservados para el encabezado en cada página
// -----------------------------------------------------------
const DEFAULT_COSTS = {
    disenoAlto: 4600,
    disenoBajo: 4100,
    platinaAlto: 2900,
    platinaBajo: 2600,
    minDiseno: 15000,
    minPlatina: 6000
};

// --- CONSTANTES PARA REDONDEO ---
const ROUNDING_CONFIG = {
    peso: 2,           // 2 decimales para pesos
    precio: 0,         // 0 decimales para precios (redondeo a miles)
    moneda: 0,         // 0 decimales para valores monetarios
    porcentaje: 2      // 2 decimales para porcentajes
};

// --- FUNCIONES DE REDONDEO  ---
function redondearValor(valor, tipo = 'moneda') {
    const decimales = ROUNDING_CONFIG[tipo] || 0;
    const factor = Math.pow(10, decimales);
    return Math.round((valor || 0) * factor) / factor;
}

function redondearAPesos(valor) {
    return Math.round(valor / 50) * 50;
}

// --- Checkbox borrar-texto-iva ---
document.addEventListener('DOMContentLoaded', function() {
  const checkbox = document.getElementById('borrar-texto-iva-checkbox');
  if (checkbox) {
    checkbox.addEventListener('change', function() {
      const spans = document.querySelectorAll('span.texto-iva');
      const span_sin_iva = document.getElementsByClassName('texto-sin-iva')[0];
      spans.forEach(span => {
        if (checkbox.checked) {
          span.style.display = 'none';
          span_sin_iva.style.display = '';
          actualizarTotal(); // Actualizar total al ocultar texto de IVA
        } else {
            span.style.display = '';
            span_sin_iva.style.display = 'none';
            actualizarTotal(); // Actualizar total al ocultar texto de IVA
        }
      });
    });
  }
});

// --- FUNCIONES DE CÁLCULO  ---
function calcularPrecioPliegueOptimizado(pesoUnitario) {
    const CONFIG_PLIEGUE = {
        pesoMinimo: 4,
        pesoMaximo: 720,
        precioMinimo: 6000,
        precioMaximo: 170000
    };

    const { pesoMinimo, pesoMaximo, precioMinimo, precioMaximo } = CONFIG_PLIEGUE;
    
    if (pesoUnitario <= pesoMinimo) {
        return redondearAPesos(precioMinimo);
    } else if (pesoUnitario >= pesoMaximo) {
        return redondearAPesos(precioMaximo);
    } else {
        const precio = precioMinimo + ((pesoUnitario - pesoMinimo) / (pesoMaximo - pesoMinimo)) * (precioMaximo - precioMinimo);
        return redondearAPesos(precio);
    }
}

function calcularCostoProcesoLaserOptimizado(cantidad, pesoTotal, proceso) {
    if (cantidad <= 0 || pesoTotal <= 0 || proceso === "Ninguno") return 0;

    const config = {
        disenoAlto: parseFloat(document.getElementById('precioDisenoAlto').value) || DEFAULT_COSTS.disenoAlto,
        disenoBajo: parseFloat(document.getElementById('precioDisenoBajo').value) || DEFAULT_COSTS.disenoBajo,
        platinaAlto: parseFloat(document.getElementById('precioPlatinaAlto').value) || DEFAULT_COSTS.platinaAlto,
        platinaBajo: parseFloat(document.getElementById('precioPlatinaBajo').value) || DEFAULT_COSTS.platinaBajo,
        minDiseno: parseFloat(document.getElementById('minDiseno').value) || DEFAULT_COSTS.minDiseno,
        minPlatina: parseFloat(document.getElementById('minPlatina').value) || DEFAULT_COSTS.minPlatina
    };

    let costoPorKg, costoMinimo, factorPeso;

    if (proceso === "Diseño") {
        costoPorKg = cantidad >= 10 ? config.disenoBajo : config.disenoAlto;
        costoMinimo = config.minDiseno;
        factorPeso = 1.5;
    } else if (proceso === "Platina") {
        costoPorKg = cantidad >= 10 ? config.platinaBajo : config.platinaAlto;
        costoMinimo = config.minPlatina;
        factorPeso = 0.8;
    } else {
        return 0;
    }
    
    const costoBase = (pesoTotal * factorPeso) * costoPorKg;
    const costoLote = pesoTotal <= 10 ? Math.max(costoBase, costoMinimo) : costoBase;
    const costoUnitario = cantidad > 0 ? costoLote / cantidad : 0;
    
    return redondearAPesos(costoUnitario);
}

// --- FUNCIÓN PARA CARGAR JSON POR DEFECTO ---
async function cargarJSONPorDefecto() {
    try {
        document.getElementById('loading').innerHTML = 'Cargando materiales por defecto...';
        
        const response = await fetch('materiales_precios.json');
        if (!response.ok) {
            throw new Error(`Error al cargar materiales_precios.json: ${response.status}`);
        }
        
        const jsonData = await response.json();
        
        if (!jsonData || jsonData.length === 0) {
            throw new Error('El archivo JSON está vacío o no contiene datos válidos.');
        }

        // Validar que el JSON tenga la estructura esperada
        if (!validarColumnas(jsonData)) {
            throw new Error('El archivo JSON no contiene las columnas requeridas.');
        }

        db = limpiarDatos(jsonData);

        document.getElementById('loading').innerHTML = `Materiales cargados: ${db.length} materiales disponibles.`;
        setTimeout(() => {
            document.getElementById('loading').style.display = 'none';
            document.getElementById('tabla').style.display = 'table';
            document.getElementById('btnAgregar').style.display = 'block';
            document.getElementById('btnExportarPDF').style.display = 'block';
            agregarFila();
            configurarEventosGlobales();
            actualizarTotal();
        }, 500);

    } catch (error) {
        console.error('Error al cargar el JSON por defecto:', error);
        document.getElementById('loading').innerHTML = 
            '⚠️ Error al cargar materiales por defecto: ' + error.message + 
            '<br>Por favor, cargue un archivo Excel manualmente.';
    }
}

// --- FUNCIONES AUXILIARES PARA PDF ---
function drawHeader(doc, logoBase64, pageNumber, totalPages) {
    const PAGE_WIDTH = doc.internal.pageSize.getWidth();

    // Logo (opcional)
    const logoX = 10;
    const logoY = 17;
    const logoWidth = 55;
    const logoHeight = 11.15;
    if (logoBase64) {
        doc.addImage(logoBase64, 'PNG', logoX, logoY, logoWidth, logoHeight);
    }

    // Encabezado centrado
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('METAL CORTES RISARALDA S.A.S', PAGE_WIDTH / 2, 18, { align: 'center' });

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('NIT: 900077031', PAGE_WIDTH / 2, 24, { align: 'center' });
    doc.text('Calle 18 #16b-09, Barrio Mejía Robledo, Pereira', PAGE_WIDTH / 2, 30, { align: 'center' });
    doc.text('BANCOLOMBIA S.A - Cta. Corriente: 85732406952', PAGE_WIDTH / 2, 36, { align: 'center' });

    // Línea divisoria
    doc.setDrawColor(0);
    doc.setLineWidth(0.5);
    doc.line(15, 38, PAGE_WIDTH - 15, 38);
}

function obtenerDatosTablaParaPDF() {
    const tableBody = document.querySelector("#tabla tbody");
    const filas = Array.from(tableBody.querySelectorAll("tr"));
    const data = [];
    const columns = [
        "Cant", "Material", "Dimenciones (mm)", "Calibre (mm)", "Peso Unit. (kg)", 
        "Precio Unit.material.", "Servicios", "Material + servicios", "T.servicios + materiales"
    ];
    let notaClienteProvee = [];
    let contadorFilas = 0;

    filas.forEach(fila => {
        contadorFilas++;
        
        // 1. SELECTORES BÁSICOS Y VERIFICACIÓN
        const cantidadInput = fila.querySelector(".cantidad");
        const materialInput = fila.querySelector(".material");
        const anchoInput = fila.querySelector(".ancho");
        const largoInput = fila.querySelector(".largo");
        
        if (!cantidadInput || !materialInput) {
             console.warn(`Fila ${contadorFilas} omitida: faltan campos de entrada.`);
             return; 
        }

        const clienteProveeCheckbox = fila.querySelector(".materialCliente");
        const clienteProvee = clienteProveeCheckbox ? clienteProveeCheckbox.checked : false;
        
        if (clienteProvee) {
            notaClienteProvee.push(`Fila ${contadorFilas}`);
        }
        
        // 2. EXTRACCIÓN Y LIMPIEZA DE VALORES NUMÉRICOS
        const cleanNumericValue = (selector, isInput = false) => {
            const element = fila.querySelector(selector);
            let value = '';

            if (element) {
                value = isInput ? element.value : element.textContent;
            }

            const cleanValue = value.replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '');
            return parseFloat(cleanValue) || 0;
        };

        const cantidad = cleanNumericValue(".cantidad", true);
        const cantidadPliegues = cleanNumericValue(".cantidadPliegues", true);
        const precioPliegueUnitario = cleanNumericValue(".precioPliegueCalculado");
        const costoProcesoUnitario = cleanNumericValue(".costoProcesoCalculado");
        
        // 3. CÁLCULO DE LA COLUMNA CONSOLIDADA "Total Servicios" (Fórmula solicitada)
        const totalServiciosConsolidado = 
            (precioPliegueUnitario * cantidadPliegues * cantidad) + 
            (costoProcesoUnitario * cantidad);

        // 4. PREPARACIÓN DEL ARRAY FINAL DE DATOS (9 COLUMNAS)
        const material = materialInput.value;
        const rowData = [
            cantidadInput.value,
            `${material} ${clienteProvee ? 'PROVISTO' : ''}`, 
            `${anchoInput ? anchoInput.value : 'N/A'}x${largoInput ? largoInput.value : 'N/A'}`,
            fila.querySelector(".espesor")?.value || 'N/A',
            fila.querySelector(".pesoUnit")?.textContent || '0,00',
            fila.querySelector(".precioUnit")?.textContent || '0,00',
            
            // ÍNDICE 6: NUEVA COLUMNA DE SERVICIOS (Formateada a COP)
            formatCOP(totalServiciosConsolidado, 0),
            
            fila.querySelector(".precioUnitConPliegue")?.textContent || '0,00', // P/U Final
            fila.querySelector(".precioIVA")?.textContent || '$0,00'           // Total (+IVA)
        ];
        data.push(rowData);
    });

    return { 
        tableData: data, 
        tableColumns: columns,
        notaClienteProvee: notaClienteProvee.length > 0 ? `Material del Cliente (solo se cobran servicios y procesos): ${notaClienteProvee.join(', ')}` : '' 
    };
}

// --- FUNCIONES PARA MANEJO DE ARCHIVOS E IMÁGENES ---
function fileToDataURL(file) {
    return new Promise((resolve) => {
        if (!file) {
            resolve(null);
            return;
        }
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
    });
}

function previewImages() {
    const files = document.getElementById('imageFiles').files;
    const preview = document.getElementById('imagePreview');
    preview.innerHTML = '';
    
    imageDataURLs = [];
    
    if (files.length === 0) return;
    
    Array.from(files).forEach((file, index) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            const previewItem = document.createElement('div');
            previewItem.className = 'image-preview-item';
            
            const img = document.createElement('img');
            img.src = e.target.result;
            img.alt = 'Preview';
            
            const removeBtn = document.createElement('button');
            removeBtn.className = 'remove-btn';
            removeBtn.innerHTML = '×';
            removeBtn.onclick = function() {
                previewItem.remove();
                // Actualizar el file input
                const dt = new DataTransfer();
                const currentFiles = document.getElementById('imageFiles').files;
                
                for (let i = 0; i < currentFiles.length; i++) {
                    if (i !== index) {
                        dt.items.add(currentFiles[i]);
                    }
                }
                document.getElementById('imageFiles').files = dt.files;
                previewImages(); // Actualizar preview
            };
            
            previewItem.appendChild(img);
            previewItem.appendChild(removeBtn);
            preview.appendChild(previewItem);
            
            imageDataURLs.push(e.target.result);
        };
        reader.readAsDataURL(file);
    });
}

// --- FUNCIONES PARA GENERACIÓN DE PDF ---
async function addImageAnnexesToPdf(pdf, images) {
    if (!images || images.length === 0 || !pdf) {
        console.warn('No hay imágenes para agregar o el objeto PDF es inválido');
        return;
    }
    const MARGIN_LEFT = 15;
    const CONTENT_START_Y = 40;
    const PAGE_WIDTH = pdf.internal.pageSize.getWidth();
    const PAGE_HEIGHT = pdf.internal.pageSize.getHeight();
    const MAX_WIDTH = 80;
    const MAX_HEIGHT = 60;
    const SPACE_X = 5;
    const SPACE_Y = 10;
    
    let currentY = CONTENT_START_Y;
    let currentX = MARGIN_LEFT;

    pdf.addPage();
    drawHeader(pdf, logoBase64, pdf.internal.getNumberOfPages(), 0);
    currentY = CONTENT_START_Y;
    
    try {
        for (let i = 0; i < images.length; i++) {
            const dataURL = images[i];
            
            if (currentY + MAX_HEIGHT + SPACE_Y > PAGE_HEIGHT - MARGIN_LEFT) {
                pdf.addPage();
                drawHeader(pdf, logoBase64, pdf.internal.getNumberOfPages(), 0);
                currentY = CONTENT_START_Y;
                currentX = MARGIN_LEFT;
            }
            
            if (currentX + MAX_WIDTH > PAGE_WIDTH - MARGIN_LEFT) {
                currentX = MARGIN_LEFT;
                currentY += MAX_HEIGHT + SPACE_Y;
                
                if (currentY + MAX_HEIGHT + SPACE_Y > PAGE_HEIGHT - MARGIN_LEFT) {
                    pdf.addPage();
                    drawHeader(pdf, logoBase64, pdf.internal.getNumberOfPages(), 0);
                    currentY = CONTENT_START_Y;
                    currentX = MARGIN_LEFT;
                }
            }

            try {
                const imageType = dataURL.includes('data:image/jpeg') ? 'JPEG' : dataURL.includes('data:image/png') ? 'PNG' : 'JPEG';
                pdf.addImage(dataURL, imageType, currentX, currentY, MAX_WIDTH, MAX_HEIGHT);
                currentX += MAX_WIDTH + SPACE_X;
            } catch (error) {
                console.error('Error al agregar imagen al PDF:', error);
            }
        }
    } catch (error) {
        console.error('Error en addImageAnnexesToPdf:', error);
        throw error;
    }
}

async function exportarPDFAlternativo() {
    document.getElementById('btnExportarPDF').disabled = true;
    document.getElementById('btnExportarPDF').textContent = 'Generando PDF...';
    
    const rowCount = document.querySelectorAll("#tabla tbody tr").length;
    if (rowCount === 0) {
        alert("ERROR: La tabla de cotización está vacía. Por favor, agregue al menos una fila antes de exportar.");
        document.getElementById('btnExportarPDF').disabled = false;
        document.getElementById('btnExportarPDF').textContent = 'Exportar PDF 📄';
        return;
    }
    
    try {
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
        const { tableData, tableColumns, notaClienteProvee } = obtenerDatosTablaParaPDF();
        
        const nombreCliente = document.getElementById('nombreCliente').value || 'Cliente No Especificado';
        const consecutivo = document.getElementById('consecutivoCotizacion').value || 'SinConsecutivo';
        const filename = 'Cotizacion_' + consecutivo + '.pdf';
        const totalFinalValue = document.getElementById("totalFinal").textContent;
        
        let currentY = MARGIN_TOP_RESERVED + 5;

        drawHeader(pdf, logoBase64, 1, 0);
        
        const responsable = document.getElementById('responsableCotizacion').value || 'N/A';
        const nit = document.getElementById('nit').value || 'N/A';
        const telefono = document.getElementById('telefono').value || 'N/A';
        const formaPago = document.getElementById('formaPago').value || 'N/A';
        const plazoEntrega = document.getElementById('plazoEntrega').value || 'N/A';
        const validezOferta = document.getElementById('validezOferta').value || 'N/A';
        const notas = document.getElementById('notasObservaciones').value || '';
        const fecha = new Date().toLocaleDateString('es-ES');
        
        pdf.setFontSize(14);
        pdf.setTextColor(0, 128, 0);
        pdf.text("COTIZACION DE MATERIALES Y SERVICIOS", PAGE_WIDTH / 2, currentY, { align: 'center' });
        currentY += 5;
        pdf.setDrawColor(200);
        pdf.line(MARGIN_LEFT, currentY, PAGE_WIDTH - MARGIN_RIGHT, currentY);
        currentY += 4;

        pdf.setFontSize(8);
        pdf.setTextColor(0);
        pdf.setFont("helvetica", "normal");

        pdf.text(`CLIENTE: ${nombreCliente}`, MARGIN_LEFT, currentY);
        pdf.text(`FECHA: ${fecha}`, MARGIN_LEFT, currentY + 3.5);
        
        pdf.text(`Consecutivo: ${consecutivo}`, PAGE_WIDTH - MARGIN_RIGHT, currentY, { align: 'right' });
        pdf.text(`Responsable: ${responsable}`, PAGE_WIDTH - MARGIN_RIGHT, currentY + 3.5, { align: 'right' });
        currentY += 8;

        pdf.setDrawColor(220);
        pdf.setFillColor(250);
        pdf.rect(MARGIN_LEFT, currentY, PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT, 10, 'FD');
        const totalWidth = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT;

        const col1 = MARGIN_LEFT + 2;
        const col2 = MARGIN_LEFT + 40;
        const col3 = MARGIN_LEFT + 78;
        const col4 = MARGIN_LEFT + 116;
        const col5 = MARGIN_LEFT + 154;

        const validezOfertaTexto = `Validez: ${validezOferta}`;
        const splitValidez = pdf.splitTextToSize(validezOfertaTexto, totalWidth - col5);
        const plazoEntregaTexto = `Plazo: ${plazoEntrega}`;
        const splitPlazo = pdf.splitTextToSize(plazoEntregaTexto, col5 - col4 - 2);

        pdf.text(`NIT: ${nit}`, col1, currentY + 3.5);
        pdf.text(`Teléfono: ${telefono}`, col2, currentY + 3.5);
        pdf.text(`Forma de Pago: ${formaPago}`, col3, currentY + 3.5);
        pdf.text(splitPlazo, col4, currentY + 3.5);
        pdf.text(splitValidez, col5, currentY + 3.5);

        currentY += 15;
        
        pdf.autoTable({
            startY: currentY,
            head: [tableColumns],
            body: tableData,
            styles: { fontSize: 8, cellPadding: 1, overflow: 'linebreak' },
            headStyles: { fillColor: [0, 128, 0], textColor: [255, 255, 255], fontStyle: 'bold' },
            alternateRowStyles: { fillColor: [240, 240, 240] },
            columnStyles: {
                0: { cellWidth: 10, halign: 'center' },
                1: { cellWidth: 40, overflow: 'linebreak' },
                2: { cellWidth: 20, halign: 'center' },
                3: { cellWidth: 15, halign: 'right' },
                4: { cellWidth: 15, halign: 'right' },
                5: { cellWidth: 18, halign: 'right' },
                6: { cellWidth: 30, halign: 'right', fontStyle: 'bold', fillColor: [200, 230, 200] },
                7: { cellWidth: 18, halign: 'right' },
                8: { cellWidth: 18, halign: 'right', fontStyle: 'bold' }
            },
            margin: { 
                top: MARGIN_TOP_RESERVED, 
                left: MARGIN_LEFT, 
                right: MARGIN_RIGHT, 
                bottom: 10 
            },
            didDrawPage: function (data) {
                drawHeader(pdf, logoBase64, data.pageNumber, 0);
            },
        });

        currentY = pdf.lastAutoTable.finalY + 5;

        const totalX = PAGE_WIDTH - MARGIN_RIGHT - 50;
        const noteMaxWidth = totalX - MARGIN_LEFT - 5;
        const totalHeight = 8;
        
        let requiredNoteHeight = 0;
        let splitText = [];
        
        if (notaClienteProvee) {
            pdf.setFontSize(8);
            pdf.setTextColor(0, 0, 128);
            splitText = pdf.splitTextToSize(`MATERIAL PROVISTO POR CLIENTE: ${notaClienteProvee}`, noteMaxWidth);
            requiredNoteHeight = splitText.length * 3.5 + 5;
        }
        
        const requiredBlockHeight = Math.max(requiredNoteHeight, totalHeight) + 5;
        
        if (currentY + requiredBlockHeight > pdf.internal.pageSize.getHeight() - 10) {
             pdf.addPage();
             drawHeader(pdf, logoBase64, pdf.internal.getNumberOfPages(), 0);
             currentY = MARGIN_TOP_RESERVED + 5;
        }

        if (notaClienteProvee) {
            pdf.text(splitText, MARGIN_LEFT, currentY);
            pdf.setTextColor(0);
        }
        
        pdf.setFillColor(0, 128, 0);
        pdf.rect(totalX, currentY, 50, 8, 'F');
        pdf.setTextColor(255, 255, 255);
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(8.5);

        pdf.text("TOTAL FINAL", totalX + 2, currentY + 3.5);
        const checkbox = document.getElementById('borrar-texto-iva-checkbox');
        if (!checkbox.checked) {
            pdf.text("19%IVA:", totalX + 2, currentY + 6.5);
        }
  /*       else{
            pdf.text("test:", totalX + 2, currentY + 6.5);
        } */

        pdf.text(
          totalFinalValue.replace('Total + IVA (19%):', '').trim(),
          totalX + 48,
          currentY + 5.5,
          { align: 'right' }
        );        

        currentY += requiredBlockHeight;

        if (notas) {
            pdf.setFontSize(9);
            pdf.setFont("helvetica", "bold");
            
            const splitNotas = pdf.splitTextToSize(notas, PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT);
            
            const requiredNotesHeight = splitNotas.length * 3.5 + 5;
            if (currentY + requiredNotesHeight > pdf.internal.pageSize.getHeight() - 10) {
                 pdf.addPage();
                 drawHeader(pdf, logoBase64, pdf.internal.getNumberOfPages(), 0);
                 currentY = MARGIN_TOP_RESERVED + 5;
            }
            
            pdf.setTextColor(0);
            pdf.text("OBSERVACIONES:", MARGIN_LEFT, currentY);
            currentY += 3;
            pdf.setFont("helvetica", "normal");
            
            pdf.text(splitNotas, MARGIN_LEFT, currentY);
            currentY += requiredNotesHeight;
        }

        const initialPages = pdf.internal.getNumberOfPages();
        await addImageAnnexesToPdf(pdf, imageDataURLs, MARGIN_TOP_RESERVED);

        const totalPages = pdf.internal.getNumberOfPages();
        for (let i = 1; i <= totalPages; i++) {
            pdf.setPage(i);
            drawHeader(pdf, logoBase64, i, totalPages);
        }

        pdf.save(filename);

    } catch (error) {
        console.error("Error al generar el PDF con jsPDF y autoTable:", error);
        alert('Ocurrió un error al generar el PDF. Revise la consola para más detalles. ');
    } finally {
        document.getElementById('btnExportarPDF').disabled = false;
        document.getElementById('btnExportarPDF').textContent = 'Exportar PDF 📄';
    }
}

async function exportarPDF() {
    return await exportarPDFAlternativo();
}

// --- FUNCIONES EXISTENTES (MANTENIDAS) ---
function limpiarValorMonetario(valor) {
  if (valor === null || valor === undefined) return 0;
  if (typeof valor === 'number') return valor;
  return parseFloat(valor.toString().replace(/[$.,]/g, '')) || 0;
}

function formatCOP(num, decimales = 2) {
  return (num || 0).toLocaleString("es-CO", { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
}

function validarColumnas(jsonData) {
  const columnasRequeridas = [
    "MATERIAL", "Ancho (mm)", "Largo (mm)", "Calibre (mm)", "Densidad Kg/mm³",
    "Vlr final Venta Lámina completa", "Precio venta kilo cortado"
  ];
  const columnasArchivo = Object.keys(jsonData[0] || {});
  return columnasRequeridas.every(col => columnasArchivo.includes(col));
}

function limpiarDatos(jsonData) {
  return jsonData.map(item => ({ 
    ...item, 
    // Dimensiones y peso
    "Ancho (mm)": Number(item["Ancho (mm)"]) || 0,
    "Largo (mm)": Number(item["Largo (mm)"]) || 0,
    "Calibre (mm)": Number(item["Calibre (mm)"]) || 0, 
    "Densidad Kg/mm³": Number(item["Densidad Kg/mm³"]) || 0, 
    "KILOS": Number(item["KILOS"]) || 0, // <<-- Faltante
    
    // Precios y Utilidades
    "Precio kg compra": Number(item["Precio kg compra"]) || 0, // <<-- Faltante
    "Valor formato unid sin iva": Number(item["Valor formato unid sin iva"]) || 0, // <<-- Faltante
    "Vlr del kilo para venta lamina completa": Number(item["Vlr del kilo para venta lamina completa"]) || 0, // <<-- Faltante
    "Vlr final Venta Lámina completa": Number(item["Vlr final Venta Lámina completa"]) || 0, 
    "Precio venta kilo cortado": Number(item["Precio venta kilo cortado"]) || 0,
    "% Utilidad fornato lámina completa": Number(item["% Utilidad fornato lámina completa"]) || 0, // <<-- Faltante
    "% venta x kg cortado": Number(item["% venta x kg cortado"]) || 0 // <<-- Faltante
  }));
}

function manejarCargaArchivo(e) {
  document.getElementById('loading').innerHTML = 'Procesando archivo...';
  document.getElementById('loading').style.display = 'block';
  document.getElementById('tabla').style.display = 'none';
  document.getElementById('btnAgregar').style.display = 'none';
  document.getElementById('btnExportarPDF').style.display = 'none';
  document.querySelector("#tabla tbody").innerHTML = "";

  const file = e.target.files[0];
  if (!file) {
    document.getElementById('loading').innerHTML = 'Por favor, carga un archivo *materiales.xlsx* para comenzar.';
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const data = new Uint8Array(e.target.result);
    try {
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { raw: true, defval: null });

      if (!jsonData || jsonData.length === 0 || !validarColumnas(jsonData)) {
        throw new Error('El archivo Excel está vacío o no contiene las columnas requeridas.');
      }

      db = limpiarDatos(jsonData);

      document.getElementById('loading').innerHTML = `Archivo cargado: ${db.length} materiales.`;
      setTimeout(() => {
        document.getElementById('loading').style.display = 'none';
        document.getElementById('tabla').style.display = 'table';
        document.getElementById('btnAgregar').style.display = 'block';
        document.getElementById('btnExportarPDF').style.display = 'block';
        agregarFila();
        configurarEventosGlobales();
        actualizarTotal();
      }, 500);

    } catch (error) {
      console.error('Error al procesar el archivo Excel:', error);
      document.getElementById('loading').innerHTML = '⚠️ Error al procesar los datos: ' + error.message;
    }
  };
  reader.readAsArrayBuffer(file);
}

function calcularPeso(ancho, largo, espesor, densidad) {
  if (!ancho || !largo || !espesor || !densidad) return 0;
  return redondearValor(ancho * largo * espesor * densidad, 'peso');
}

// FUNCIÓN ACTUALIZADA CON REDONDEOS OPTIMIZADOS
function actualizarFila(fila) {
  const clienteProvee = fila.querySelector(".materialCliente").checked;
  const material = fila.querySelector(".material").value;
  const ancho = parseFloat(fila.querySelector(".ancho").value) || 0;
  const largo = parseFloat(fila.querySelector(".largo").value) || 0;
  const espesor = parseFloat(fila.querySelector(".espesor").value) || 0;
  const cantidad = parseFloat(fila.querySelector(".cantidad").value) || 1;
  const cantidadPliegues = parseFloat(fila.querySelector(".cantidadPliegues").value) || 0;
  const precioPliegueManual = parseFloat(fila.querySelector(".precioPliegueManual").value) || 0;
  const precioKgManual = parseFloat(fila.querySelector(".precioKgManual").value) || 0;
  const proceso = fila.querySelector(".proceso").value;
  const precioProcesoManual = parseFloat(fila.querySelector(".precioProcesoManual").value) || 0;

  const porcentaje = parseFloat(document.getElementById("descuentoAumento").value) || 0;
  const aplicarDescuento = document.getElementById("aplicarDescuento").checked;
  const aplicarAumento = document.getElementById("aplicarAumento").checked;

  let precioUnitarioMaterialBase = 0;
  let precioKg = 0;
  let pesoUnitario = 0;
  let densidad = 0;
  let tipo = "-";
  fila.className = "";

  const formatoExacto = detectarFormato(material, ancho, largo, espesor);
  let materialData = null;

  if (formatoExacto) {
    materialData = formatoExacto;
    tipo = "Formato";
    fila.className = "formato";
  } else if (material && espesor > 0) {
    materialData = db.find(i => i.MATERIAL === material && Math.abs(parseFloat(i["Calibre (mm)"]) - espesor) < 0.01);
    if (materialData) {
      tipo = "Retal";
      fila.className = "retal";
    }
  }
  
  if (materialData) {
      densidad = materialData["Densidad Kg/mm³"];
      pesoUnitario = calcularPeso(ancho, largo, espesor, densidad);

      if (formatoExacto) {
          precioUnitarioMaterialBase = materialData["Vlr final Venta Lámina completa"];
          precioKg = pesoUnitario > 0 ? precioUnitarioMaterialBase / pesoUnitario : 0;
      } else {
          precioKg = materialData["Precio venta kilo cortado"];
          precioUnitarioMaterialBase = pesoUnitario * precioKg;
      }

      if (precioUnitarioMaterialBase > 0 && porcentaje !== 0) {
          let factor = 1;
          if (aplicarDescuento) {
              factor = 1 - Math.abs(porcentaje) / 100;
          } else if (aplicarAumento && !aplicarDescuento) {
              factor = 1 + Math.abs(porcentaje) / 100;
          }
          precioUnitarioMaterialBase *= factor;
          precioKg = pesoUnitario > 0 ? precioUnitarioMaterialBase / pesoUnitario : 0;
      }
  }

  if (precioKgManual > 0) {
      precioKg = precioKgManual;
      precioUnitarioMaterialBase = pesoUnitario * precioKg;
  }

  if (clienteProvee) {
      precioUnitarioMaterialBase = 0;
      precioKg = 0;
      fila.className = fila.className.includes("formato") ? "formato" : fila.className.includes("retal") ? "retal" : "";
      fila.className += " material-cliente";
  }

  const pesoTotal = redondearValor(pesoUnitario * cantidad, 'peso');
  
  // USO DE FUNCIONES OPTIMIZADAS PARA REDONDEO
  const precioPliegueCalculado = precioPliegueManual > 0
    ? redondearAPesos(precioPliegueManual)
    : calcularPrecioPliegueOptimizado(pesoUnitario);
    
  const precioPliegueTotal = precioPliegueCalculado * cantidadPliegues * cantidad;

  const costoProcesoTotalBatch = calcularCostoProcesoLaserOptimizado(cantidad, pesoTotal, proceso);
  const costoProcesoUnitarioCalculado = cantidad > 0 ? costoProcesoTotalBatch / cantidad : 0;
  const costoProcesoUnitario = precioProcesoManual > 0 ? precioProcesoManual : costoProcesoUnitarioCalculado;
  const costoProcesoTotal = costoProcesoUnitario * cantidad;

  const precioUnitarioFinal = (precioUnitarioMaterialBase) + (precioPliegueCalculado * cantidadPliegues) + costoProcesoUnitario;
  const precioTotal = precioUnitarioFinal * cantidad;
  
  const precioTotalMaterialSinServicios = precioUnitarioMaterialBase * cantidad;
  const precioIVA = (precioTotalMaterialSinServicios * 1.19) + precioPliegueTotal + costoProcesoTotal;

  // APLICAR REDONDEO A TODOS LOS VALORES MONETARIOS
  fila.querySelector(".tipo").innerText = tipo;
  fila.querySelector(".pesoUnit").innerText = formatCOP(pesoUnitario);
  fila.querySelector(".pesoTotal").innerText = formatCOP(pesoTotal);
  fila.querySelector(".precioKgCalculado").innerText = formatCOP(precioKg);
  fila.querySelector(".precioUnit").innerText = formatCOP(redondearAPesos(precioUnitarioMaterialBase));
  fila.querySelector(".precioPliegueCalculado").innerText = formatCOP(precioPliegueCalculado, 0);
  fila.querySelector(".costoProcesoCalculado").innerText = formatCOP(costoProcesoUnitario, 0);
  fila.querySelector(".precioUnitConPliegue").innerText = formatCOP(redondearAPesos(precioUnitarioFinal));
  fila.querySelector(".precioTotal").innerText = formatCOP(redondearAPesos(precioTotal));
  fila.querySelector(".precioIVA").innerText = formatCOP(redondearAPesos(precioIVA));

  fila.querySelector(".material").dataset.pesoUnit = pesoUnitario.toFixed(4);
  fila.querySelector(".material").dataset.precioUnit = precioUnitarioMaterialBase.toFixed(2);
  fila.querySelector(".material").dataset.ancho = ancho;
  fila.querySelector(".material").dataset.largo = largo;
  fila.querySelector(".material").dataset.calibre = espesor;
  fila.querySelector(".material").dataset.precioKg = precioKg.toFixed(2);
  fila.querySelector(".material").dataset.precioTotalKg = pesoTotal.toFixed(2);
  fila.querySelector(".material").dataset.valorTotalFila = precioTotal.toFixed(2);
  fila.querySelector(".precioIVA").dataset.valor = precioIVA.toFixed(2);

  actualizarTotal();
}

function actualizarTotal() {
  let total = 0;
  document.querySelectorAll("#tabla tbody tr").forEach(fila => {
      const valor = parseFloat(fila.querySelector(".precioIVA").dataset.valor) || 0;
      total += valor;
  });

  let texto = '';
  const checkbox = document.getElementById('borrar-texto-iva-checkbox');
  if (checkbox) {
        if (checkbox.checked) {
            texto = 'Total: '
        } else {
            texto = 'Total + IVA (19%):'
        }
  }

  //Debo agregar las ultimas 10 lineas  en un momento que esté detectando los cambios en el checkbox para que se actualice el texto cada vez que se cambie el estado del checkbox, pero por ahora lo dejo así para no generar conflictos con el resto del código



  document.getElementById("totalFinal").innerText =
    `${texto} $${formatCOP(redondearAPesos(total))}`;
}

function agregarFila() {
  if (db.length === 0 && document.getElementById('tabla').style.display !== 'none') {
    return;
  }

  const tbody = document.querySelector("#tabla tbody");
  const fila = document.createElement("tr");
  const materiales = [...new Set(db.map(i => i.MATERIAL))].sort();

  fila.innerHTML = `
    <td><input type="checkbox" class="materialCliente material-checkbox"></td>
    <td>
      <select class="material material-select">
        <option value="">Seleccionar</option>
        ${materiales.map(m => `<option value="${m}">${m}</option>`).join('')}
      </select>
    </td>
    <td><input type="number" class="ancho dim-input" step="1" min="0" placeholder="mm"></td>
    <td><input type="number" class="largo dim-input" step="1" min="0" placeholder="mm"></td>
    <td>
      <select class="espesor calibre-select">
        <option value="">Sel.</option>
      </select>
    </td>
    <td><input type="number" class="cantidad cant-input" value="1" min="1"></td>
    <td class="pesoUnit result-cell">0.00</td>
    <td class="pesoTotal result-cell">0.00</td>
    <td class="tipo">-</td>
    <td>
      <div class="precio-kg-container">
        <span class="precioKgCalculado result-cell" style="font-size: 0.8em;">0.00</span>
        <input type="number" class="precioKgManual" step="0.01" min="0" placeholder="Kg Man.">
      </div>
    </td>
    <td class="precioUnit result-cell">0.00</td>
    <td><input type="number" class="cantidadPliegues pliegue-input" value="0" min="0" step="1"></td>
    <td>
      <div class="pliegue-container">
        <span class="precioPliegueCalculado result-cell" style="font-size: 0.8em;">0</span>
        <input type="number" class="precioPliegueManual" step="1000" min="0" placeholder="Plieg. Man.">
      </div>
    </td>
    <td>
        <select class="proceso">
            <option value="Ninguno">Ninguno</option>
            <option value="Diseño">Diseño</option>
            <option value="Platina">Platina</option>
        </select>
    </td>
    <td>
        <div class="proceso-container">
            <span class="costoProcesoCalculado result-cell" style="font-size: 0.8em;">0</span>
            <input type="number" class="precioProcesoManual" step="1" min="0" placeholder="Proc. Man.">
        </div>
    </td>
    <td class="precioUnitConPliegue result-cell">0.00</td>
    <td class="precioTotal result-cell">0.00</td>
    <td class="precioIVA result-cell" data-valor="0.00">0.00</td>
    <td><button class="delete-btn" onclick="this.parentElement.parentElement.remove(); actualizarTotal();">Eliminar</button></td>
  `;

  fila.querySelector(".material").addEventListener("change", function() {
    actualizarEspesores(fila, this.value);
    actualizarFila(fila);
  });

  const inputs = fila.querySelectorAll("input:not([type='checkbox']), select");
  inputs.forEach(input => {
    input.addEventListener("input", () => {
      actualizarFila(fila);
    });
  });
  
  fila.querySelector(".materialCliente").addEventListener("change", () => actualizarFila(fila));

  tbody.appendChild(fila);
  actualizarFila(fila);
}

function configurarEventosGlobales() {
  const recalcularTodo = () => {
    document.querySelectorAll("#tabla tbody tr").forEach(fila => {
      actualizarFila(fila);
    });
  };

  document.getElementById("descuentoAumento").addEventListener("input", recalcularTodo);
  document.getElementById("aplicarDescuento").addEventListener("change", recalcularTodo);
  document.getElementById("aplicarAumento").addEventListener("change", recalcularTodo);
  
  document.querySelectorAll('.laser-config input').forEach(input => {
    input.addEventListener('input', recalcularTodo);
  });

  document.getElementById('imageFiles').addEventListener('change', previewImages);
}

function generarEstructuraPDF() {
    const consecutivo = document.getElementById('consecutivoCotizacion').value;
    const responsable = document.getElementById('responsableCotizacion').value;
    const nit = document.getElementById('nit').value;
    const telefono = document.getElementById('telefono').value;
    const formaPago = document.getElementById('formaPago').value;
    const plazoEntrega = document.getElementById('plazoEntrega').value;
    const validezOferta = document.getElementById('validezOferta').value;
    const notas = document.getElementById('notasObservaciones').value;

    let tablaHTML = `
        <div class="pdf-container">
        <style>
        .pdf-container {
            width: 100%;
            margin: 0 auto;
            padding: 5mm; 
            box-sizing: border-box;
        }
        .pdf-header {
            margin-bottom: 10px;
            font-size: 10px;
            border-bottom: 1px solid #000;
            padding-bottom: 5px;
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
        }
        .pdf-header div { margin-right: 15px; }
        .pdf-summary-title { 
            font-size: 12px; 
            font-weight: bold; 
            text-align: center; 
            margin-bottom: 5px; 
            margin-top: 10px; 
            padding-bottom: 3px; 
            border-bottom: 1px solid #ccc; 
            color: #000; 
        } 
        .pdf-note-section { 
            margin-top: 10px; 
            font-size: 9px; 
            page-break-inside: avoid;
        }
        </style>

        <div class="pdf-summary-title">COTIZACION DE MATERIALES Y SERVICIOS</div>

        <div class="pdf-metadata" style="display: flex; justify-content: space-between; font-size: 9px; margin-bottom: 10px;">
            <div style="min-width: 45%;">
                <strong>CLIENTE:</strong> [Nombre Cliente]
                <br><strong>FECHA:</strong> ${new Date().toLocaleDateString('es-ES')}
            </div>
            <div style="min-width: 45%; text-align: right;">
                <strong>Consecutivo:</strong> ${consecutivo}
                <br><strong>Responsable:</strong> ${responsable}
            </div>
        </div>
        
        <div class="pdf-metadata" style="display: flex; justify-content: space-between; font-size: 8px; margin-bottom: 10px; border: 1px solid #ddd; padding: 5px;">
            <div><strong>NIT:</strong> ${nit}</div>
            <div><strong>Teléfono:</strong> ${telefono}</div>
            <div><strong>Forma de Pago:</strong> ${formaPago}</div>
            <div><strong>Plazo de Entrega:</strong> ${plazoEntrega}</div>
            <div><strong>Validez de la Oferta:</strong> ${validezOferta}</div>
        </div>
        
        ${notas ? `<div class="pdf-note-section" style="color: #000;"><strong>OBSERVACIONES:</strong><br>${notas.replace(/\n/g, '<br>')}</div>` : ''}
        
        </div>
    `;
    return tablaHTML;
}

// Funciones existentes que se mantienen igual
function detectarFormato(material, ancho, largo, espesor) {
  if (!material || !ancho || !largo || !espesor) return null;

  const formatoExacto = db.find(item =>
    item.MATERIAL === material &&
    Math.abs(item["Ancho (mm)"] - ancho) < 1 &&
    Math.abs(item["Largo (mm)"] - largo) < 1 &&
    Math.abs(item["Calibre (mm)"] - espesor) < 0.01
  );
  return formatoExacto || null;
}

function obtenerEspesoresPorMaterial(material) {
  if (!material) return [];
  return [...new Set(db
    .filter(item => item.MATERIAL === material)
    .map(item => parseFloat(item["Calibre (mm)"]))
  )].sort((a, b) => a - b);
}

function actualizarEspesores(fila, material) {
  const espesorSelect = fila.querySelector(".espesor");
  const espesores = obtenerEspesoresPorMaterial(material);
  const valorActual = espesorSelect.value;

  espesorSelect.innerHTML = '<option value="">Sel.</option>' +
    espesores.map(e => `<option value="${e}">${e}</option>`).join('');

  if (valorActual && espesores.includes(parseFloat(valorActual))) {
    espesorSelect.value = valorActual;
  }
  if (espesores.length === 1) {
     espesorSelect.value = espesores[0];
  }
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('xlsxFile').addEventListener('change', manejarCargaArchivo, false);
    configurarEventosGlobales();
    
    // Cargar JSON por defecto al iniciar
    cargarJSONPorDefecto();
});