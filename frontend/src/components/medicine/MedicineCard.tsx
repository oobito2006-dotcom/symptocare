import { 
  Pill, 
  Building2, 
  AlertCircle, 
  FileText, 
  DollarSign, 
  Package,
  FlaskConical,
  Stethoscope,
  Layers 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MedicineDetails } from "@/lib/api";

interface MedicineCardProps {
  medicine: MedicineDetails;
  ocrResult?: string;
}

export function MedicineCard({ medicine, ocrResult }: MedicineCardProps) {
  return (
    <div className="animate-slide-up space-y-6">
      {/* OCR Result */}
      {ocrResult && (
        <Card className="shadow-soft border-accent/30 bg-accent/5">
          <CardContent className="flex items-start gap-3 pt-6">
            <FileText className="h-5 w-5 shrink-0 text-accent" />
            <div>
              <p className="font-medium text-foreground">Detected Text (OCR)</p>
              <p className="mt-1 text-sm text-muted-foreground">{ocrResult}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Medicine Details */}
      <Card className="shadow-card overflow-hidden">
        <CardHeader className="bg-accent/5 border-b border-accent/10">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                <Pill className="h-7 w-7 text-accent" />
              </div>
              <div>
                <span className="text-sm font-medium text-muted-foreground">Medicine</span>
                <p className="text-2xl font-bold text-foreground">{medicine.name}</p>
                
                {/* Meta Information Row */}
                <div className="mt-2 flex flex-wrap gap-2">
                  {medicine.type && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <Package className="h-3 w-3" />
                      {medicine.type}
                    </Badge>
                  )}
                  
                  {medicine.packSize && (
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Layers className="h-3 w-3" />
                      {medicine.packSize}
                    </Badge>
                  )}
                  
                  {medicine.priceRupee && (
                    <Badge variant="default" className="flex items-center gap-1">
                      <DollarSign className="h-3 w-3" />
                      ₹{medicine.priceRupee.toFixed(2)}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            
            {/* Medicine Image (if available) */}
            {medicine.imageUrl && (
              <div className="h-16 w-16 overflow-hidden rounded-lg border border-border">
                <img 
                  src={medicine.imageUrl} 
                  alt={medicine.name}
                  className="h-full w-full object-contain"
                />
              </div>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6 pt-6">
          {/* Composition */}
          {medicine.composition && (
            <div>
              <h4 className="mb-2 text-sm font-semibold text-foreground flex items-center gap-2">
                <FlaskConical className="h-4 w-4 text-accent" />
                Composition
              </h4>
              <p className="text-muted-foreground">{medicine.composition}</p>
            </div>
          )}

          {/* Uses / Indications */}
          {medicine.uses && (
            <div>
              <h4 className="mb-2 text-sm font-semibold text-foreground flex items-center gap-2">
                <Stethoscope className="h-4 w-4 text-accent" />
                Uses / Indications
              </h4>
              <p className="text-muted-foreground">{medicine.uses}</p>
            </div>
          )}

          {/* Description */}
          {medicine.description && (
            <div>
              <h4 className="mb-2 text-sm font-semibold text-foreground">Description</h4>
              <p className="text-muted-foreground">{medicine.description}</p>
            </div>
          )}

          {/* Usage Instructions */}
          {medicine.usage && (
            <div>
              <h4 className="mb-2 text-sm font-semibold text-foreground">How to Use</h4>
              <p className="text-muted-foreground">{medicine.usage}</p>
            </div>
          )}

          {/* Grid Layout for Additional Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Manufacturer */}
            {medicine.manufacturerName && (
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Manufacturer</p>
                  <p className="font-medium text-foreground">{medicine.manufacturerName}</p>
                </div>
              </div>
            )}

            {/* Chemical Class */}
            {medicine.chemicalClass && (
              <div>
                <h4 className="text-sm font-semibold text-foreground">Chemical Class</h4>
                <p className="text-sm text-muted-foreground">{medicine.chemicalClass}</p>
              </div>
            )}

            {/* Therapeutic Class */}
            {medicine.therapeuticClass && (
              <div>
                <h4 className="text-sm font-semibold text-foreground">Therapeutic Class</h4>
                <p className="text-sm text-muted-foreground">{medicine.therapeuticClass}</p>
              </div>
            )}
          </div>

          {/* Side Effects */}
          {Array.isArray(medicine.sideEffects) && medicine.sideEffects.length > 0 && (
            <div>
              <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                <AlertCircle className="h-4 w-4 text-warning" />
                Possible Side Effects
              </h4>
              <div className="flex flex-wrap gap-2">
                {medicine.sideEffects.map((effect, index) => (
                  <Badge key={index} variant="outline" className="border-warning/30 text-muted-foreground">
                    {effect}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Substitutes */}
          {medicine.substitutes && medicine.substitutes.length > 0 && (
            <div>
              <h4 className="mb-2 text-sm font-semibold text-foreground">Available Substitutes</h4>
              <div className="flex flex-wrap gap-2">
                {medicine.substitutes.map((substitute, index) => (
                  <Badge key={index} variant="secondary" className="bg-success/10 text-success">
                    {substitute}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Image URL (if not displayed in header) */}
          {medicine.imageUrl && !medicine.imageUrl.includes("data:image") && (
            <div className="pt-4 border-t border-border">
              <h4 className="mb-2 text-sm font-semibold text-foreground">Medicine Image</h4>
              <div className="relative h-48 w-full overflow-hidden rounded-lg border border-border">
                <img 
                  src={medicine.imageUrl} 
                  alt={`${medicine.name} package`}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}