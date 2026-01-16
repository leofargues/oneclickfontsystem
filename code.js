"use strict";
// This plugin creates a typography system based on user input and a configuration template.
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// ---------------------------------------------------------
// CONSTANTS & CONFIGURATION
// ---------------------------------------------------------
const TRANSLATIONS = {
    fr: {
        systemName: "Système de Typographie",
        headerCredits: "En-tête & Crédits",
        header: "En-tête",
        credit: "Crédit",
        mainFontLabel: "Police Principale",
        secondaryFontLabel: "Police Secondaire",
        titles: "Titres",
        paragraphsLinks: "Paragraphes & Liens",
        madeWith: "Créé avec ",
        by: "\nPar @leobecomeadesigner",
        titleStyle: "Titre Style",
        styles: {
            h1: ["Titre h1", "Titre", "TitreBarré", "TitreGras", "TitreGrasBarré"],
            h2: ["Titre h2", "Titre", "TitreBarré", "TitreGras", "TitreGrasBarré"],
            h3: ["Titre h3", "Titre", "TitreBarré", "TitreGras", "TitreGrasBarré"],
            h4: ["Titre h4", "Titre", "TitreBarré", "TitreGras", "TitreGrasBarré"],
            p1: ["Paragraphe p1", "Paragraphe", "ParagrapheBarré", "ParagrapheGras", "ParagrapheGrasBarré"],
            p2: ["Paragraphe p2", "Paragraphe", "ParagrapheBarré", "ParagrapheGras", "ParagrapheGrasBarré"],
            p3: ["Paragraphe p3", "Paragraphe", "ParagrapheBarré", "ParagrapheGras", "ParagrapheGrasBarré"],
            l: ["Lien l1", "Lien", "LienBarré", "LienGras", "LienGrasBarré"]
        }
    },
    en: {
        systemName: "Typography System",
        headerCredits: "Header & Credits",
        header: "Header",
        credit: "Credit",
        mainFontLabel: "Primary Font",
        secondaryFontLabel: "Secondary Font",
        titles: "Titles",
        paragraphsLinks: "Paragraphs & Links",
        madeWith: "Made with ",
        by: "\nBy @leobecomeadesigner",
        titleStyle: "Title Style",
        styles: {
            h1: ["Heading h1", "Heading", "HeadingStrikethrough", "HeadingBold", "HeadingBoldStrikethrough"],
            h2: ["Heading h2", "Heading", "HeadingStrikethrough", "HeadingBold", "HeadingBoldStrikethrough"],
            h3: ["Heading h3", "Heading", "HeadingStrikethrough", "HeadingBold", "HeadingBoldStrikethrough"],
            h4: ["Heading h4", "Heading", "HeadingStrikethrough", "HeadingBold", "HeadingBoldStrikethrough"],
            p1: ["Paragraph p1", "Paragraph", "ParagraphStrikethrough", "ParagraphBold", "ParagraphBoldStrikethrough"],
            p2: ["Paragraph p2", "Paragraph", "ParagraphStrikethrough", "ParagraphBold", "ParagraphBoldStrikethrough"],
            p3: ["Paragraph p3", "Paragraph", "ParagraphStrikethrough", "ParagraphBold", "ParagraphBoldStrikethrough"],
            l: ["Link l1", "Link", "LinkStrikethrough", "LinkBold", "LinkBoldStrikethrough"]
        }
    }
};
const getSystemConfig = (t) => ({
    mainFont: "Inter",
    secondaryFont: "Roboto",
    mainFontStyles: {
        "h1": { "size": 38, "styles": t.styles.h1 },
        "h2": { "size": 32, "styles": t.styles.h2 },
        "h3": { "size": 24, "styles": t.styles.h3 },
        "h4": { "size": 20, "styles": t.styles.h4 }
    },
    secondaryFontStyles: {
        "p1": { "size": 20, "styles": t.styles.p1 },
        "p2": { "size": 16, "styles": t.styles.p2 },
        "p3": { "size": 15, "styles": t.styles.p3 },
        "l": { "size": 12, "styles": t.styles.l }
    }
});
const COLORS = {
    dark: {
        section: { r: 55 / 255, g: 55 / 255, b: 55 / 255 },
        text: { r: 1, g: 1, b: 1 },
        label: { r: 0.7, g: 0.7, b: 0.7 }
    },
    light: {
        section: { r: 1, g: 1, b: 1 },
        text: { r: 0, g: 0, b: 0 },
        label: { r: 0.5, g: 0.5, b: 0.5 }
    }
};
// ---------------------------------------------------------
// MAIN PLUGIN LOGIC
// ---------------------------------------------------------
// Show the UI with a custom size
figma.showUI(__html__, { width: 320, height: 480 });
// Load available fonts and send to UI
figma.listAvailableFontsAsync().then(fonts => {
    const fontNames = [...new Set(fonts.map(font => font.fontName.family))].sort();
    figma.ui.postMessage({ type: 'load-fonts', fonts: fontNames });
});
figma.ui.onmessage = (msg) => __awaiter(void 0, void 0, void 0, function* () {
    if (msg.type === 'create-system') {
        const { primaryFont, secondaryFont, primaryBoldOnly, secondaryBoldOnly, theme, language } = msg;
        // Define colors based on theme
        const isDark = theme === 'dark';
        const themeColors = isDark ? COLORS.dark : COLORS.light;
        // Get Translations
        const t = TRANSLATIONS[language] || TRANSLATIONS.en;
        const systemConfig = getSystemConfig(t);
        try {
            const availableFonts = yield figma.listAvailableFontsAsync();
            // ---------------------------------------------------------
            // HELPER FUNCTIONS (Optimized)
            // ---------------------------------------------------------
            /**
             * Finds the best matching style for a font family and loads it.
             */
            const loadBestStyle = (family, matchType) => __awaiter(void 0, void 0, void 0, function* () {
                const familyFonts = availableFonts.filter(f => f.fontName.family === family);
                if (familyFonts.length === 0)
                    return null;
                let preferredStyles = [];
                if (matchType === 'Black') {
                    preferredStyles = ["Black", "Heavy", "ExtraBold"];
                }
                else if (matchType === 'Bold') {
                    preferredStyles = ["Bold", "SemiBold", "Medium"];
                }
                else {
                    preferredStyles = ["Regular", "Normal", "Book", "Light", "Medium"];
                }
                // Try preferences
                for (const style of preferredStyles) {
                    const match = familyFonts.find(f => f.fontName.style === style);
                    if (match) {
                        return match.fontName.style; // Just return style name, we load later in batch
                    }
                }
                // Fallback to anything available
                const fallback = familyFonts[0];
                return fallback ? fallback.fontName.style : null;
            });
            // ---------------------------------------------------------
            // FONT LOADING
            // ---------------------------------------------------------
            // 1. Identify required styles
            // We need: Inter (Reg, Bold, Black), Primary (Reg, Bold), Secondary (Reg, Bold)
            const [interRegStyle, interBoldStyle, interBlackStyle, primRegStyle, primBoldStyle, secRegStyle, secBoldStyle] = yield Promise.all([
                loadBestStyle("Inter", "Regular"),
                loadBestStyle("Inter", "Bold"),
                loadBestStyle("Inter", "Black"),
                loadBestStyle(primaryFont, "Regular"),
                loadBestStyle(primaryFont, "Bold"),
                loadBestStyle(secondaryFont, "Regular"),
                loadBestStyle(secondaryFont, "Bold")
            ]);
            if (!interRegStyle || !interBoldStyle || !interBlackStyle) {
                throw new Error("Could not load required Inter font styles.");
            }
            if (!primRegStyle)
                throw new Error(`Could not find font family: ${primaryFont}`);
            if (!secRegStyle)
                throw new Error(`Could not find font family: ${secondaryFont}`);
            // 2. Construct FontNames
            const fontsToLoad = [
                { family: "Inter", style: interRegStyle },
                { family: "Inter", style: interBoldStyle },
                { family: "Inter", style: interBlackStyle },
                { family: primaryFont, style: primRegStyle },
                { family: primaryFont, style: primBoldStyle || primRegStyle }, // Fallback logic
                { family: secondaryFont, style: secRegStyle },
                { family: secondaryFont, style: secBoldStyle || secRegStyle } // Fallback logic
            ];
            // 3. Load ALL fonts in parallel
            yield Promise.all(fontsToLoad.map(font => figma.loadFontAsync(font)));
            // 4. Define resolved FontNames for usage
            const labelFontName = { family: "Inter", style: interRegStyle };
            const brandingBoldFont = { family: "Inter", style: interBoldStyle };
            const brandingBlackFont = { family: "Inter", style: interBlackStyle };
            const getFont = (family, variant) => {
                const name = family === 'Primary' ? primaryFont : secondaryFont;
                let style = "";
                if (family === 'Primary') {
                    style = variant === 'Bold' ? (primBoldStyle || primRegStyle) : primRegStyle;
                }
                else {
                    style = variant === 'Bold' ? (secBoldStyle || secRegStyle) : secRegStyle;
                }
                return { family: name, style };
            };
            // ---------------------------------------------------------
            // UI CONSTRUCTION
            // ---------------------------------------------------------
            const nodes = [];
            // MAIN CONTAINER
            const mainFrame = figma.createFrame();
            mainFrame.name = t.systemName;
            mainFrame.layoutMode = "VERTICAL";
            mainFrame.counterAxisSizingMode = "AUTO";
            mainFrame.primaryAxisSizingMode = "AUTO";
            mainFrame.itemSpacing = 50;
            mainFrame.fills = [];
            mainFrame.x = 0;
            mainFrame.y = 0;
            // 1. TOP ROW (Header + Branding)
            const topRowFrame = figma.createFrame();
            topRowFrame.name = t.headerCredits;
            topRowFrame.layoutMode = "HORIZONTAL";
            topRowFrame.layoutAlign = "STRETCH";
            topRowFrame.counterAxisSizingMode = "AUTO";
            topRowFrame.primaryAxisAlignItems = "SPACE_BETWEEN";
            topRowFrame.fills = [];
            // HEADER (Left)
            const headerFrame = figma.createFrame();
            headerFrame.name = t.header;
            headerFrame.layoutMode = "VERTICAL";
            headerFrame.counterAxisSizingMode = "AUTO";
            headerFrame.primaryAxisSizingMode = "AUTO";
            headerFrame.itemSpacing = 24;
            headerFrame.fills = [];
            const createSummary = (text, size, familyType) => {
                const node = figma.createText();
                node.fontName = getFont(familyType, 'Bold');
                node.fontSize = size;
                node.characters = text;
                node.fills = [{ type: 'SOLID', color: themeColors.text }];
                headerFrame.appendChild(node);
            };
            createSummary(t.mainFontLabel, 64, 'Primary');
            createSummary(t.secondaryFontLabel, 48, 'Secondary');
            topRowFrame.appendChild(headerFrame);
            // BRANDING (Right)
            const brandName = "OneClick Font System";
            const fullText = t.madeWith + brandName + t.by;
            const brandingNode = figma.createText();
            brandingNode.name = t.credit;
            brandingNode.fontName = brandingBoldFont;
            brandingNode.fontSize = 16;
            brandingNode.characters = fullText;
            brandingNode.textAlignHorizontal = "RIGHT";
            brandingNode.fills = [{ type: 'SOLID', color: themeColors.text }];
            // Apply Black to Brand Name
            const brandStartIndex = t.madeWith.length;
            const brandEndIndex = brandStartIndex + brandName.length;
            brandingNode.setRangeFontName(brandStartIndex, brandEndIndex, brandingBlackFont);
            topRowFrame.appendChild(brandingNode);
            mainFrame.appendChild(topRowFrame);
            // GENERATE STYLES
            const generateSection = (configObj, familyType, isBoldOnly) => {
                const sectionName = familyType === 'Primary' ? t.titles : t.paragraphsLinks;
                const sectionFrame = figma.createFrame();
                sectionFrame.name = sectionName;
                sectionFrame.layoutMode = "VERTICAL";
                sectionFrame.primaryAxisSizingMode = "AUTO";
                sectionFrame.counterAxisSizingMode = "AUTO";
                sectionFrame.itemSpacing = 20;
                sectionFrame.fills = [];
                for (const key in configObj) {
                    const item = configObj[key];
                    const size = item.size;
                    const labelText = item.label;
                    let variations = item.styles;
                    if (isBoldOnly) {
                        // Check for "Gras" (FR) or "Bold" (EN)
                        variations = variations.filter(style => style.includes("Gras") || style.includes("Bold"));
                    }
                    if (variations.length === 0)
                        continue;
                    // 1. Create Label (if exists)
                    if (labelText) {
                        const labelNode = figma.createText();
                        labelNode.fontName = labelFontName;
                        labelNode.fontSize = 12;
                        labelNode.characters = labelText;
                        labelNode.fills = [{ type: 'SOLID', color: themeColors.label }];
                        sectionFrame.appendChild(labelNode);
                    }
                    // 2. Render Variants Row
                    const rowFrame = figma.createFrame();
                    rowFrame.layoutMode = "HORIZONTAL";
                    rowFrame.counterAxisSizingMode = "AUTO";
                    rowFrame.primaryAxisSizingMode = "AUTO";
                    rowFrame.itemSpacing = 40;
                    rowFrame.fills = [];
                    if (variations.length > 0) {
                        rowFrame.name = variations[0];
                    }
                    variations.forEach((varText, index) => {
                        const node = figma.createText();
                        const isBold = varText.includes("Gras") || varText.includes("Bold");
                        const isStrikethrough = varText.includes("Barré") || varText.includes("Strikethrough");
                        const fontToUse = getFont(familyType, isBold ? 'Bold' : 'Regular');
                        node.fontName = fontToUse;
                        node.characters = varText;
                        node.fontSize = size;
                        node.fills = [{ type: 'SOLID', color: themeColors.text }];
                        if (isStrikethrough) {
                            node.textDecoration = "STRIKETHROUGH";
                        }
                        node.name = index === 0 ? t.titleStyle : varText;
                        rowFrame.appendChild(node);
                    });
                    sectionFrame.appendChild(rowFrame);
                }
                mainFrame.appendChild(sectionFrame);
            };
            // Generate Main and Secondary Sections
            generateSection(systemConfig.mainFontStyles, 'Primary', primaryBoldOnly);
            generateSection(systemConfig.secondaryFontStyles, 'Secondary', secondaryBoldOnly);
            // Resizing Logic
            let maxWidth = 0;
            mainFrame.children.forEach(child => {
                if (child.name !== t.headerCredits && child.width > maxWidth) {
                    maxWidth = child.width;
                }
            });
            if (maxWidth < 500)
                maxWidth = 500;
            mainFrame.counterAxisSizingMode = "FIXED";
            mainFrame.resize(maxWidth, mainFrame.height);
            topRowFrame.layoutAlign = "STRETCH";
            topRowFrame.primaryAxisSizingMode = "FIXED";
            // Finalize & Wrap in Section
            const mainSection = figma.createSection();
            mainSection.name = t.systemName;
            mainSection.fills = [{ type: 'SOLID', color: themeColors.section }];
            mainSection.appendChild(mainFrame);
            const padding = 100;
            mainFrame.x = padding;
            mainFrame.y = padding;
            mainSection.resizeWithoutConstraints(mainFrame.width + (padding * 2), mainFrame.height + (padding * 2));
            figma.currentPage.appendChild(mainSection);
            nodes.push(mainSection);
            figma.currentPage.selection = nodes;
            figma.viewport.scrollAndZoomIntoView(nodes);
            figma.notify("System generated successfully!");
        }
        catch (error) {
            console.error(error);
            figma.notify("An error occurred: " + (error instanceof Error ? error.message : String(error)));
        }
    }
    // Always close the plugin after work
    figma.closePlugin();
});
