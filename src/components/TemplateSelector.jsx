import { Card, CardContent } from "@/components/ui/card";

const templates = [
  { id: 1, title: "Birthday Flyer", preview: "/birthday.png" },
  { id: 2, title: "Business Card", preview: "/business.png" },
];

export default function TemplateSelector({ onSelect }) {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-semibold mb-2 text-[#121212]">Choose a Template</h2>
      <p className="text-gray-500 mb-8">Pick from professionally designed layouts</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {templates.map(template => (
          <Card key={template.id} onClick={() => onSelect(template)} className="cursor-pointer hover:shadow-xl border border-gray-200">
            <img src={template.preview} alt={template.title} className="w-full h-48 object-cover rounded-t-md" />
            <CardContent className="p-4">
              <h3 className="text-lg font-medium text-[#121212]">{template.title}</h3>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}