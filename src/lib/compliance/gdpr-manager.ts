import prisma from '@/lib/prisma';

// Types pour la conformité RGPD
export interface ConsentRecord {
  userId: string;
  consentType: 'essential' | 'analytics' | 'marketing' | 'personalization';
  granted: boolean;
  timestamp: Date;
  ipAddress?: string;
  version: string;
}

export interface DataExportRequest {
  userId: string;
  requestDate: Date;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  downloadUrl?: string;
}

export class GDPRManager {
  private static instance: GDPRManager;

  public static getInstance(): GDPRManager {
    if (!GDPRManager.instance) {
      GDPRManager.instance = new GDPRManager();
    }
    return GDPRManager.instance;
  }

  // Enregistrement du consentement
  async recordConsent(
    userId: string,
    consents: Partial<Record<ConsentRecord['consentType'], boolean>>,
    metadata: {
      ipAddress?: string;
      policyVersion: string;
    }
  ): Promise<void> {
    const timestamp = new Date();

    for (const [consentType, granted] of Object.entries(consents)) {
      await prisma.consent.create({
        data: {
          userId,
          type: consentType,
          granted: granted as boolean,
          timestamp,
          ipAddress: metadata.ipAddress,
        },
      });
    }
  }

  // Vérification du consentement
  async checkConsent(
    userId: string,
    consentType: ConsentRecord['consentType']
  ): Promise<{ granted: boolean; timestamp?: Date }> {
    const consent = await prisma.consent.findFirst({
      where: { userId, type: consentType },
      orderBy: { timestamp: 'desc' },
    });

    if (consent) {
      return { granted: consent.granted, timestamp: consent.timestamp };
    }

    return { granted: false };
  }

  // Export des données utilisateur (Article 20 RGPD)
  async requestDataExport(userId: string): Promise<string> {
    const record = await prisma.dataExportRequest.create({
      data: { userId, status: 'pending' },
    });

    // Traitement asynchrone
    this.processDataExport(record.id, userId).catch(console.error);
    return record.id;
  }

  private async processDataExport(requestId: string, userId: string): Promise<void> {
    try {
      await prisma.dataExportRequest.update({
        where: { id: requestId },
        data: { status: 'processing' },
      });

      const userData = await this.collectUserData(userId);
      const exportData = {
        exportDate: new Date().toISOString(),
        userId,
        data: userData,
        metadata: { version: '1.0', format: 'JSON', compliance: 'GDPR Article 20' },
      };

      const downloadUrl = await this.storeExportFile(requestId, exportData);

      await prisma.dataExportRequest.update({
        where: { id: requestId },
        data: { status: 'completed', downloadUrl, completedAt: new Date() },
      });
    } catch (error) {
      console.error('Error processing data export:', error);
      await prisma.dataExportRequest.update({
        where: { id: requestId },
        data: { status: 'failed' },
      });
    }
  }

  private async collectUserData(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        preferences: true,
        feedPosts: true,
        likes: true,
        comments: true,
        playlistCaches: true,
        lookCaches: true,
        savedEvents: true,
      },
    });

    const consents = await prisma.consent.findMany({ where: { userId } });

    return {
      profile: user,
      consents,
      exportRights: {
        dataPortability: true,
        rectification: true,
        erasure: true,
        restriction: true,
      },
    };
  }

  private async storeExportFile(requestId: string, data: unknown): Promise<string> {
    // TODO: Implémenter avec un service de stockage sécurisé
    console.log('Export data prepared for request:', requestId, JSON.stringify(data).length, 'bytes');
    return `/api/exports/${requestId}`;
  }

  // Suppression des données (Droit à l'oubli - Article 17 RGPD)
  async requestDataDeletion(userId: string): Promise<string> {
    const record = await prisma.dataDeletionRequest.create({
      data: { userId, status: 'pending' },
    });

    this.processDataDeletion(record.id, userId).catch(console.error);
    return record.id;
  }

  private async processDataDeletion(requestId: string, userId: string): Promise<void> {
    try {
      await this.anonymizeUserData(userId);

      await prisma.dataDeletionRequest.update({
        where: { id: requestId },
        data: { status: 'completed', completedAt: new Date() },
      });
    } catch (error) {
      console.error('Error processing data deletion:', error);
      await prisma.dataDeletionRequest.update({
        where: { id: requestId },
        data: { status: 'failed' },
      });
    }
  }

  private async anonymizeUserData(userId: string): Promise<void> {
    const anonymousId = `anon_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    await prisma.user.update({
      where: { id: userId },
      data: {
        name: 'Utilisateur anonyme',
        email: `${anonymousId}@anonymized.local`,
        image: null,
        bio: null,
        location: null,
      },
    });
  }

  // Audit trail
  async getAuditTrail(userId: string) {
    const consents = await prisma.consent.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
    });

    const exports = await prisma.dataExportRequest.findMany({
      where: { userId },
      orderBy: { requestedAt: 'desc' },
    });

    return [
      ...consents.map((c) => ({ auditType: 'consent' as const, date: c.timestamp, ...c })),
      ...exports.map((e) => ({ auditType: 'export' as const, date: e.requestedAt, ...e })),
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }
}

export const gdprManager = GDPRManager.getInstance();
