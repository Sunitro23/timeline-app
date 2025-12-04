type Persistence = {
  setItem(key: string, value: string): Promise<void>;
  getItem(key: string): Promise<string | null>;
  removeItem(key: string): Promise<void>;
  clear(): Promise<void>;
  exportToFile(data: string): void;
  importFromFile(callback: (data: string) => void): void;
};

export const persistence: Persistence = {
  async setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
      throw error;
    }
  },
  async getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error('Failed to read from localStorage:', error);
      return null;
    }
  },
  async removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Failed to remove from localStorage:', error);
      throw error;
    }
  },
  async clear() {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Failed to clear localStorage:', error);
      throw error;
    }
  },

  // Export data to a JSON file that the user can download
  exportToFile(data: string) {
    try {
      const blob = new Blob([data], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `timeline-data-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to export data:", error);
      throw new Error("Erreur lors de l'exportation des données");
    }
  },

  // Import data from a JSON file that the user selects
  importFromFile(callback: (data: string) => void) {
    try {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json';
      input.multiple = false;

      input.onchange = (event) => {
        const file = (event.target as HTMLInputElement).files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (e) => {
            const content = e.target?.result as string;
            if (content) {
              callback(content);
            }
          };
          reader.onerror = () => {
            throw new Error("Erreur lors de la lecture du fichier");
          };
          reader.readAsText(file);
        }
      };

      input.click();
    } catch (error) {
      console.error("Failed to import data:", error);
      throw new Error("Erreur lors de l'importation des données");
    }
  },
};
