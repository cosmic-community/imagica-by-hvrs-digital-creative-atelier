import { getServices } from '@/lib/cosmic'
import ServiceCard from '@/components/ServiceCard'

export const metadata = {
  title: 'Services - IMAGICA BY HVRS',
  description: 'Discover our suite of creative services designed to transform your vision into reality.',
}

export default async function ServicesPage() {
  const services = await getServices();

  // Group services by category
  const servicesByCategory = services.reduce((acc, service) => {
    const category = service.metadata?.category?.value || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(service);
    return acc;
  }, {} as Record<string, typeof services>);

  const categoryOrder = [
    'Strategic Foundation',
    'Creative Expression',
    'Production Excellence',
    'Collaborative Partnership'
  ];

  return (
    <div className="container-custom py-20">
      <div className="mb-16 animate-fade-in">
        <h1 className="text-5xl font-bold mb-6 text-gradient">Our Services</h1>
        <p className="text-xl text-text-secondary max-w-3xl">
          From strategic foundation to creative expression, we offer a comprehensive suite of 
          services designed to bring your imagination to life.
        </p>
      </div>

      {services.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-text-secondary text-lg">No services available at the moment.</p>
        </div>
      ) : (
        <div className="space-y-16">
          {categoryOrder
            .filter(category => servicesByCategory[category])
            .map((category) => {
              const categoryServices = servicesByCategory[category];
              if (!categoryServices || categoryServices.length === 0) {
                return null;
              }
              
              return (
                <div key={category}>
                  <h2 className="text-3xl font-bold mb-8 text-accent">{category}</h2>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {categoryServices.map((service) => (
                      <ServiceCard key={service.id} service={service} />
                    ))}
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </div>
  )
}