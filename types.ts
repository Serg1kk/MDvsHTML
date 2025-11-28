export enum AppMode {
  MD_TO_HTML = 'MD_TO_HTML',
  HTML_TO_MD = 'HTML_TO_MD',
}

export enum ExportFormat {
  HTML = 'html',
  DOC = 'doc',
  PDF = 'pdf',
  MD = 'md',
}

export interface ConvertResponse {
  markdown: string;
}
