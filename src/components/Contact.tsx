import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Let&#39;s Connect
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Reach out for opportunities or collaborations!
            </p>
          </div>

          <div className="max-w-md mx-auto">
            {/* Contact Info */}
            <div className="flex flex-col justify-center">
              <div className="bg-slate-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                  Get in Touch
                </h3>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">Email</h4>
                    <a
                      href="mailto:hazeebmarikar@gmail.com"
                      className="text-teal-600 hover:text-teal-700 transition-colors break-words"
                    >
                      hazeebmarikar@gmail.com
                    </a>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-700 mb-2">
                      Location
                    </h4>
                    <p className="text-slate-600">Sri Lanka</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-700 mb-4">
                      Connect
                    </h4>
                    <div className="flex flex-wrap gap-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-slate-300 hover:bg-slate-100 flex items-center"
                        asChild
                      >
                        <a href="https://www.linkedin.com/in/ahamed-hazeeb-902782146" target="_blank" rel="noopener noreferrer">
                          <LinkedinIcon className="w-4 h-4 mr-2" />
                          LinkedIn
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-slate-300 hover:bg-slate-100 flex items-center"
                        asChild
                      >
                        <a href="https://github.com/ahamed-hazeeb" target="_blank" rel="noopener noreferrer">
                          <GithubIcon className="w-4 h-4 mr-2" />
                          GitHub
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
