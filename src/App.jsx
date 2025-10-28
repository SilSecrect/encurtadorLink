import './App.css'
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter } from '@/components/ui/card'
import { Link, Github } from 'lucide-react'

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"


function App() {
  return (
    <section className=' bg-[#f5f5f5] h-[100vh] relative p-15'>
      <div className='flex justify-center items-center '>
        <Card className="w-full sm:w-[80%] md:w-[35%] h-[100%] p-5">
          <CardHeader >
            <CardTitle className='font-medium text-[15px] sm:text-[20px] flex gap-5'>
              <Link /> Novo Link
            </CardTitle>
            <CardDescription className="text-[10px] sm:text-[14px]">
              <p>Faça da sua URL mais flexivel conosco</p>
            </CardDescription>
            <CardAction>
              <Button variant="link"> <Github /> GitHub</Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <form action="#">
              <div className='flex flex-col gap-6'>
                <div className='grid gap-2'>
                  <Label htmlFor="Link" className="text-muted-foreground">Link Original</Label>
                  <Input
                    id="Link"
                    type="text"
                    placeholder="www.expemplo.com.br"
                    required
                  />
                </div>

                <div className='grid gap-2'>
                  <Label htmlFor="Link" className="text-muted-foreground">Link Encurtado</Label>
                  <Input
                    className="bg-[#F3F3F3]"
                    id="Link"
                    type="text"
                    placeholder="http://localhost:8080"

                  />
                </div>
              </div>

              <Button type="submit" className="w-full cursor-pointer mt-50 bg-[#2C46B1]"> Salvar Link </Button>

            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export default App
