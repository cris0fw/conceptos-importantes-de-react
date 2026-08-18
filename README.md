# React de 0 a Experto

---

### Que es StricMode en Main.tsx

Controla la manera en que funcionan los componentes lo hace de la siguiente manera:
-Crea un componente lo va a montar, lo va a destruir y lo vo va a cargar y va a ver si el estado del componente que se acaba de volver hacer es igual a antes de que se haya destruido. Por eso va a ver momento en donde en el console.log veremos cosas duplicadas.

### Detenccion de cambios

**Re-render** : Se renderiza una vez cuando hace un cambio se renderiza otra vez ejemplo: un boton una llamada asicronica
**Dom** : El dom renderiza todo el contenido del html si hay un cambio hay un trigger un trigger vendria a ser una funcion, o evento
**dom Virtual** : El dom virtual seria una copia del dom donde compara el cambio y va a ver realmente lo que cambio y ahi cuando ejecuta el render
**render** : Es ejecutar la funcion que va a ser ejecutada y su resultado se renderiza.
nuestro trabajo seria que ese numero de renders siempre sea el menos posible porque lo que hace con el virtual dom que agarra y lo compara y se fija los cambios lo re renderiza es un proceso bastante complicado..

### ¿Que es un commit dentro de react?

Un commit en React es la etapa en la que React aplica al DOM real los cambios detectados durante la fase de renderizado y reconciliación. Durante el render, React calcula qué elementos cambiaron comparando el Virtual DOM anterior con el nuevo. Luego, en la fase de commit, esos cambios se reflejan en el DOM real y se ejecutan los efectos y actualizaciones asociadas.

### Componentes

**Jsx** : Es la capacidad de tener html pero no solo html sino que tambien podemos tener logica adentro del html logica de javascript

**componente** : Un componente siempre tiene que ser la minima unidad de logica posible
y tiene que contener la logica que le pertenece

Mi estructura va a estar conformado por lo siguiente:
components
-button  
 -Button.tsx
-Indice.ts

En Button.tsx tendre mi componente reutilizable dinamico

```tsx
interface Props {
  label: string;
  parentMethod: () => void;
}

export const Button = ({ label, parentMethod }: Props) => {
  return (
    <button className="custom-button" onClick={parentMethod}>
      {label}
    </button>
  );
};
```

Indice.ts se va a encargar de exportar todo de mi boton

```ts
export * from "./button/Button";
```

Y App.tsx se encargara de pasarle los props a mi boton

```tsx
import { Button } from "./components/indice";
const [count, setCount] = useState(0);

const methodCounter = () => {
  setCount(() => count + 1);
};

<Button label={`El contador es: ${count}`} parentMethod={methodCounter} />;
```

-Por ende definimos componente tonto a aquel componente que vamos a utilizar para estilizar
-Y definimos componente inteligente aquel boton donde utilizaremos logica, estados en el

### Fragment

### UseState

El estado es el lugar donde se van a guardar las variables donde se guardan los metodos y esas cosas que luego utilizamos en el html  
Las 3 faces del estado son:

1. Cuando se monta la primera vez
2. Cuando el usuario hace la accion, y se ejecuta el estado

### Use Efect

UseEffect nos ayuda a controlar los ciclos de vida del componente. UseEffect manda un metodo porque ahi ira logica que va a ejecutar el useEffect esa logica se va a ejecutar en un momento especifico.
El useEffect lo usaremos para comunicarnos con un endpoint con entidades externas

```tsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const fetchData = async () => {
  setLoading(true);
  try {
    const response = await fetch("https://api.example.com/data");
    if (response.ok) {
      throw new Error("Error al obtener datos");
    }

    const jsonData = await response.json();

    setData(jsonData);
  } catch (error) {
    setError(error as string);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  //   1. Se monta el el componente
  // 2. Cada vez que se modifique uno de los valores del state
  fetchData();
  return () => {
    // Manejar el estado de la memoria
  };
}, []);

if (loading) {
  return <div>Loading...</div>;
}

if (error) {
  return <div>Hay errores {error}</div>;
}

return <>{JSON.stringify(data)}</>;
```

### Custom hooks

Un Custom Hook es simplemente una función que contiene lógica reutilizable de React y que utiliza otros hooks useState, useEffect, useContext

-Voy a crear una carpeta llamada Hooks y dentro un archivo llamado useFetch.ts

```ts
import { useEffect, useState } from "react";

type Data<T> = T | null;
type ErrorType = Error | null;

interface Params<T> {
  data: Data<T>;
  loading: boolean;
  error: ErrorType;
}

export const useFetch = <T>(url: string): Params<T> => {
  const [data, setData] = useState<Data<T>>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ErrorType>(null);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    const fetchData = async () => {
      try {
        const response = await fetch(url, controller);
        if (!response.ok) {
          throw new Error("Error de peticion");
        }
        const dataResponse: T = await response.json();
        setData(dataResponse);
        setError(null);
      } catch (error) {
        setError(error as Error);
      } finally {
        setLoading(false);
      }
    };

    return () => {
      controller.abort();
    };

    fetchData();
  }, [url]);

  return {
    data,
    loading,
    error,
  };
};
```

**Controller** : Cada vez que hacemos una peticion creamos un controller, que cuando hace un fetch y hace todo le vamos a colocar el controller que esto controla cuando tiene que cambiar o no y al finalizar este controller lo va a cortar

-Luego en App.tsx reutilizo mi hook personalizado

```tsx
import "./App.css";
import { useFetch } from "./hooks/useFetch";

const url = "https://api.example.com/data";
interface Data {
  username: string;
  lastName: string;
  age: number;
}

function App() {
  const { data, loading, error } = useFetch<Data>(url);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Hay errores {error.message}</div>;
  }

  return <>{JSON.stringify(data)}</>;
}

export default App;
```

### Composition pattern | Proyeccion de contenido

En lugar de crear componentes gigantes con muchas opciones, compones componentes pequeños entre sí.

Ejemplo: Componente poco flexible

```tsx
<Card
  title="Mi título"
  description="Mi descripción"
  image="/foto.jpg"
  buttonText="Comprar"
/>
```

El componente recibe otros componentes o elementos como contenido.

```tsx
function Card({ children }) {
  return <div className="card">{children}</div>;
}
```

En componentes/button/Button.tsx defini lo siguiente

```tsx
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  parentMethod: () => void;
}

interface ChildrenProps {
  children: ReactNode;
}

//Mi componente reutilizable
export const ColorRed = ({ children }: ChildrenProps) => {
  return <div style={{ color: "red" }}>{children}</div>;
};

//Mi boton reutilizable tambien
export const Button = ({ children, parentMethod }: Props) => {
  return (
    <button className="custom-button" onClick={parentMethod}>
      {children}
    </button>
  );
};
```

-En app.tsx voy a utilizarlos

```tsx
import { Button, ColorRed } from "./components/Indice";

  const handleClick = () => {
    console.log("Me hiciste click");
  };

  const alertaHola = () => {
    alert("Holaa");
  };

   <ColorRed>
      <Button parentMethod={handleClick}>Boton normal</Button>
    </ColorRed>
    <Button parentMethod={alertaHola}>Boton especial</Button>
```

### Formularios

-Paquetes a instalar

```bash
  pnpm install react-hook-form@7.62.0
```

```bash
  pnpm install zod@^4.4.3
```

```bash
 pnpm install @hookform/resolvers@^5.4.0
```

📦 components
├── 📁 Formulario
│ ├── 📁 CustomForm
│ │ ├── 📁 Components
│ │ │ ├── 📄 CustomInput.tsx
│ │ │ └── 📄 index.ts
│ │ ├── 📄 CustomForm.tsx
│ │ └── 📄 index.ts
│ └── 📋 schemas
│ ├── 📄 Form.schema.ts
│ └── 📄 index.ts
└── 📄 index.ts

Schemas 📋 Form.Schema.ts 📄

```ts
import { z } from "zod";

export const schema = z
  .object({
    name: z.string().min(1, "El nombre es obligatorio"),
    email: z.email("Correo invalido").min(1, "El correo es obligatorio"),
    password: z
      .string()
      .min(6, "La contraseña debe tener al menos 6 caracteres"),
    confirmPassword: z
      .string()
      .min(6, "La confirmacion debe tener al menos 6 caracteres"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas son invalidas",
    path: ["confirmPassword"],
  });

export type FormValues = z.infer<typeof schema>;
```

📁 Formulario / CustomForm.tsx

```tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import CustomInput from "./Components/CustomInput";
import { type FormValues, schema } from "../schemas/Indice";

export const CustomForm = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <CustomInput
        name="name"
        control={control}
        label="username"
        type="text"
        error={errors.name}
      />

      <CustomInput
        name="email"
        control={control}
        label="email"
        type="text"
        error={errors.email}
      />
      <CustomInput
        name="password"
        control={control}
        label="password"
        type="text"
        error={errors.password}
      />
      <CustomInput
        name="confirmPassword"
        control={control}
        label="confirmPassword"
        type="text"
        error={errors.confirmPassword}
      />
    </form>
  );
};
```

📁 Components / CustomInput.tsx

```tsx
import { Controller, type Control, type FieldError } from "react-hook-form";
import type { FormValues } from "../../schemas/Indice";

interface Props {
  name: keyof FormValues;
  control: Control<FormValues>;
  label: string;
  type?: string;
  error?: FieldError;
}

const CustomInput = ({ name, control, label, type, error }: Props) => {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <input
            id={name}
            type={type}
            {...field}
            className={`form-group ${error ? "is-invalid" : ""}`}
          />
        )}
      />

      {error && <p className="error">{error.message}</p>}
    </div>
  );
};

export default CustomInput;
```

### Context

context/
│ ├── global.context.ts
│ ├── global.provider.tsx

global.context.ts

```ts
import React, { createContext, useContext } from "react";

interface GlobalContextType {
  value: number | null;
  setValue: React.Dispatch<React.SetStateAction<number>>;
}

export const GlobalContext = createContext<GlobalContextType>({
  value: 0,
  setValue: () => {},
});

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);

  if (!context.value && context.value !== 0) {
    throw new Error(
      "GlobalContext must be used within a GlobalContextProvider",
    );
  }

  return context;
};
```

global.provider.tsx

```tsx
import { type ReactNode, useState } from "react";
import { GlobalContext } from "./global.context";

export const EmptyGlobalState: number = 0;

interface GlobalProps {
  children: ReactNode;
}

export const GlobalProvider = ({ children }: GlobalProps) => {
  const [value, setValue] = useState<number>(EmptyGlobalState);

  return (
    <GlobalContext.Provider value={{ value, setValue }}>
      {children}
    </GlobalContext.Provider>
  );
};
```

Usar el Provider en App.tsx o main.tsx

```tsx
import { GlobalProvider } from "./context/global.provider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GlobalProvider>
      <App />
    </GlobalProvider>
  </StrictMode>,
);
```

-Usar ese custom useGlobalContext

```tsx
import { useGlobalContext } from "../../context/global.context";

export const Button = ({ children, parentMethod }: Props) => {
  const { setValue } = useGlobalContext();

  const handleClick = () => {
    parentMethod();
    setValue(5);
  };
```

Cambiamos el valor del setValue a 5

### UseRef vs UseCallback

**UseRef** El objetivo es que nos permite crear una referencia mutatable que persiste durante todo el ciclo de vida del componente SIN causar un re-render
Otro objetivo que tiene hacer referencia a un elemento del Dom
Ejemplo: Un marcador de un libro que utilizamos para guardar la ultima posicion de lectura NO modifica el contenido del libro

EJEMPLO 1: Referenciar elementos del Dom

```tsx
import { useRef } from "react";

export const Focus = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (!inputRef.current) {
      console.log("No existe la referencia al elemento");
      return;
    }

    inputRef.current.focus();
  };

  return (
    <div>
      <input type="text" placeholder="Hace click aca" ref={inputRef} />
      <button onClick={handleClick}>Apretame</button>
    </div>
  );
};
```

EJEMPLO NUMERO 2 guardar un valor de manera interna

```tsx
import { useRef, useState } from "react";

export const BookReader = () => {
  const currentPageRef = useRef<number>(1);
  const [currentPage, setCurrentPage] = useState(1);

  const nextPage = () => {
    currentPageRef.current = currentPageRef.current + 1;
    console.log(`Avanzaste a la pagina ${currentPageRef.current}`);
  };

  const previousPage = () => {
    if (currentPageRef.current === 1) {
      console.log(
        `No se puede retroceder la pagina porque ya te encuentras ${currentPageRef.current}`,
      );
      return;
    }

    currentPageRef.current = currentPageRef.current - 1;
    console.log(`Retrocediste a la apgina ${currentPageRef.current}`);
  };

  const goToPage = (page: number) => {
    if (page < 1) {
      console.log(`No se puede saltar a un valor imposible`);
      return;
    }

    currentPageRef.current = page;
    setCurrentPage(page);
    console.log(`Saltaste a la pagina ${currentPageRef.current}`);
  };

  return (
    <div>
      <h2>Lectura de libro</h2>
      <p>Pagina actual: {currentPageRef.current}</p>
      <p>[STATE] Pagina actual: {currentPage}</p>
      <button onClick={previousPage}>Pagina anterior</button>
      <button onClick={nextPage}>Pagina siguiente</button>
      <button onClick={() => goToPage(50)}>Saltar Pagina</button>
    </div>
  );
};
```

### UseMemo

El objetivo del useMemo es memorizar (cache) el resultado de ejecutar una funcion costosa, para evitar que se vuelva a llamar al metodo
controlar si el beneficio de memorizarlo es superior al recalcularlo

Ejemplo Tenemos una lista de compras y ya calculaste el costo total de hacer toda la compra si no agregamos nada ni tampoco cambio nada, cual es el costo total ?

totalCost = 100

RENDER 1 RENDER 2
discount = 30 discount = 10

Ejecuta Ejecuta
Calculando... otra vez:
100 - 30 = 70 100 - 10 = 90

guarda guarda
deps = [100, 30] deps = [100, 10]
value = 70 value = 90

RENDER 3 RENDER 4
discount = 25 discount = 30

Ejecuta otra vez: Ejecuta otra vez:
Calculando... Calculando...
100 - 25 = 75 100 - 30 = 70

guarda.. Guarda...
deps = [100, 25] Anterior: [100, 25]
value = 75 Actual: [100, 30]

RENDER 5
discount = 30

Ahora si
Anterior: [100, 30]
Actual: [100, 30]

No cambió nada.
❌ No ejecuta la función
✅ Devuelve el valor guardado (70)

```tsx
import { useMemo, useState } from "react";

interface Item {
  id: number;
  name: string;
  price: number;
}

export const ShoppingCart = () => {
  const [items, setItems] = useState<Item[]>([
    {
      id: 1,
      name: "Manzana",
      price: 1.5,
    },
    {
      id: 2,
      name: "Pera",
      price: 2.0,
    },
    {
      id: 3,
      name: "Leche",
      price: 1.0,
    },
  ]);

  const [discount, setDiscount] = useState<number>(0);

  const totalCost = useMemo(() => {
    return items.reduce((total, item) => total + item.price, 0);
  }, [items]);

  const finalCost = useMemo(() => {
    return totalCost - discount;
  }, [totalCost, discount]);

  const addItem = () => {
    const newItem = {
      id: items.length + 1,
      name: `Producto ${items.length + 1}`,
      price: Math.random() + 5,
    };

    setItems([...items, newItem]);
  };

  return (
    <div>
      <h2>Lista de compras </h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name}: ${item.price.toFixed(2)}
          </li>
        ))}
      </ul>

      <p>Costo Total: ${totalCost.toFixed(2)}</p>
      <p>
        Descuento:
        <input
          type="number"
          value={discount}
          onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
        />
      </p>

      <p>Costo final: ${finalCost.toFixed(2)}</p>
      <button onClick={addItem}>Agregar producto</button>
    </div>
  );
};
```

### UseCallback

El objetivo de useCallback para memorizar una instancia de una funcion.
hace que un hijo no renderice
Ejemplo:
Supongamos que tenes un numero de telefono al que llamas con frecuencia en vez de marcarlo continuamente lo vamos a almacenar en los contactos del telefono a menos el numero cambie siempre utilizo el mismo contacto

```tsx
import { memo, useCallback, useState } from "react";

interface Contact {
  id: number;
  name: string;
  phone: string;
}

interface ContactProps {
  contact: Contact;
  onCall: (phone: string) => void;
}

const ContactCallback = memo(({ contact, onCall }: ContactProps) => {
  console.log(`Renderizando contacto ${contact.name}`);

  return (
    <div>
      <h3>{contact.name}</h3>
      <p>Telefono: {contact.phone}</p>
      <button onClick={() => onCall(contact.name)}>LLamar</button>
    </div>
  );
});

export const PhoneBook = () => {
  const [contact, setContact] = useState<Contact[]>([
    {
      id: 1,
      name: "Luis",
      phone: "123-453-343",
    },
    {
      id: 2,
      name: "Micaela",
      phone: "234-325-213",
    },
    {
      id: 3,
      name: "In",
      phone: "453-453-213",
    },
  ]);

  const [log, setLog] = useState<string>("");

  const makeCall = useCallback(
    (phone: string) => setLog(`LLamando al ${phone}`),
    [],
  );

  const addPhone = () => {
    const newContact = {
      id: contact.length + 1,
      name: `Contacto ${contact.length + 1}`,
      phone: `${Math.floor(1000000 + Math.random() * 90000000)}`,
    };

    setContact([...contact, newContact]);
  };

  return (
    <div>
      <h2>Agenda contacto</h2>
      {contact.map((item) => (
        <ContactCallback key={item.id} contact={item} onCall={makeCall} />
      ))}
      <button onClick={addPhone}>Agregar numero</button>
      <p>{log}</p>
    </div>
  );
};
```

### Portals

Los Portals (Portales) en React permiten renderizar un componente en una parte diferente del DOM, aunque siga perteneciendo al mismo árbol de componentes de React.
Ejemplo un Modal

En Index.html abajo de id="root" colocamos

```html
<div id="modal"></div>
```

Components/Modal/Modal.tsx

```tsx
import type React from "react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useModalContext } from "./Indice";
import "./Modal.css";

interface Props {
  children: React.ReactNode;
}

export const Modal = ({ children }: Props) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const { state, setState } = useModalContext();

  const closeModal = () => setState(false);

  const modalRoot = document.getElementById("modal");

  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setState(false);
      }
    };

    if (state) {
      document.addEventListener("keydown", handleEsc);
    }

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [setState, state]);

  if (!state || !modalRoot) {
    return null;
  }

  //Children: Que es lo que queremos renderizar
  //Container: donde queremos renderizarlo
  return createPortal(
    <div className="overlay" onClick={closeModal}>
      <div className="modal" onClick={handleContentClick} ref={modalRef}>
        {children}
        <button className="close-button" onClick={closeModal}>
          Close
        </button>
      </div>
    </div>,
    modalRoot,
  );
};
```

En components/Modal/Modal.context.txs

```tsx
import { createContext, useContext, useState, type ReactNode } from "react";

type ModalContextType = {
  state: Boolean;
  setState: React.Dispatch<React.SetStateAction<boolean>>;
};

export const ModalContext = createContext<ModalContextType>({
  state: false,
  setState: () => null,
});

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<boolean>(false);

  return (
    <ModalContext.Provider value={{ state, setState }}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModalContext = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("Modal is being used outside is't provider");
  }

  return context;
};
```

En main.tsx

```tsx
import { ModalProvider } from "./components/Modal/Indice.ts";
    <StrictMode>
    <ModalProvider>

        <App />

    </ModalProvider>
  </StrictMode>,
```

Y en App.tsx

```tsx
  const { setState } = useModalContext();
  const openModal = () => setState(true);

  <Modal>
    <div>
      <h2>Cositas</h2>
    </div>
  </Modal>
  <button onClick={openModal}>Abrite Modal</button>
```

### Error boundaries

**Errores que captura el ErrorBoundary**
✅Errores durante el renderizado de componentes hijos.
✅Errores en métodos del ciclo de vida (componentDidMount, componentDidUpdate, etc.).
✅Errores en constructores de componentes hijos.

**Errores que no captura automaticamente**
❌Errores en event handlers (onClick, onChange, etc.).
❌Errores en código asíncrono (setTimeout, promesas, fetch).
❌Errores del lado del servidor (SSR).
❌Errores lanzados dentro del mismo ErrorBoundary.
❌UseEffect, useState (depende hay que manejarlos y mandarlos al ciclo de vida)

ErrorBoundary.tsx

```tsx
import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryState {
  hasError: boolean;
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    console.log("Derived error", error);

    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.log("Error: ", error);
    console.log("Error info: ", errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h1>OOps! Algo salio mal</h1>;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

### Ejemplos de errores que detecta el ErrorBoundary

### Property undefined, null

```tsx
import { useState } from "react";

export const UndefinedExample = () => {
  const [obj] = useState<{ prop?: string }>({});

  return <div>{obj.prop!.length}</div>;
};
```

### UseEffect mandarle un error de golpe

```tsx
import { useEffect } from "react";

export const EfectExample = () => {
  useEffect(() => {
    throw new Error("Ups");
  }, []);

  return <div></div>;
};
```

### Promise | con promesas controladas mandandole un error

```tsx
import { useEffect, useState } from "react";

export const PromiseError = () => {
  const [data, setData] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        throw new Error("Hay un error");
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        }
      }
    };
    fetchData();
  }, []);

  if (error) {
    throw error;
  }

  return <div>{data}</div>;
};
```

### Axios Interceptor

### React-router-rom

-Vamos a instalar la dependencia

```bash
pnpm install react-router-dom
```

-Creo dos carpetas una privada y una publica
-En el private Dashboard.tsx.
-En el publico Login.tsx

PrivateGuard.tsx | en src/guard.PrivateGuard.tsx

```tsx
import { Navigate, Outlet } from "react-router-dom";

export const PrivateGuard = () => {
  const token = localStorage.getItem("token");

  return token ? <Outlet /> : <Navigate to="/login" replace />;
};
```

AppRouter.tsx | En la raiz de src

```tsx
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./public/Login";
import { PrivateGuard } from "./guard/PrivateGuard";
import PrivateRouter from "./private/PrivateRouter";
import RoutesWithNoFound from "./components/RoutesWithNoFound/RoutesWithNoFound";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <RoutesWithNoFound>
        <Route path="/" element={<Navigate to={"/login"} />} />
        <Route path="/login" element={<Login />} />
        <Route element={<PrivateGuard />}>
          <Route path="/private/*" element={<PrivateRouter />} />
        </Route>
      </RoutesWithNoFound>
    </BrowserRouter>
  );
};
```

RoutesWithNoFound.tsx en components

```tsx
import type { ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

export interface Props {
  children: ReactNode;
}
const RoutesWithNoFound = ({ children }: Props) => {
  return (
    <Routes>
      {children}
      <Route path="*" element={<Navigate to="/404" />} />
      <Route path="/404" element={<h1>Pagina no encontrada</h1>} />
    </Routes>
  );
};

export default RoutesWithNoFound;
```

PrivateRouter.tsx | dentro de la carpeta private

```tsx
import { Navigate, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import RoutesWithNoFound from "../components/RoutesWithNoFound/RoutesWithNoFound";

const PrivateRouter = () => {
  return (
    <RoutesWithNoFound>
      <Route path="/" element={<Navigate to={"/dashboard"} />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/gastos" element={<Gastos />} />
      <Route path="/users" element={<User />} />
    </RoutesWithNoFound>
  );
};

export default PrivateRouter;
```

AppHookContainer.tsx | En la raiz
-Pondriamos todo lo que estaria en App.tsx a este archivo nuevo

```tsx
import App from "./App";
import "./App.css";
import { AppRouter } from "./AppRouter";
import { GlobalProvider } from "./context/global.provider";
import ErrorBoundary from "./ErrorBoundary";
import { ModalProvider } from "./components/Modal/Indice.ts";

function AppHookContainer() {
  return (
    <ErrorBoundary>
      <GlobalProvider>
        <ModalProvider>
          <App>
            <AppRouter />
          </App>
        </ModalProvider>
      </GlobalProvider>
    </ErrorBoundary>
  );
}

export default AppHookContainer;
```

En main.tsx | ahora en lugar de renderizar App.tsx vamos a renderizar AppRouter.tsx

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AppHookContainer from "./AppHookContainer.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppHookContainer />
  </StrictMode>,
);
```

App.tsx | Quedaria de la siguiente forma

```tsx
import "./App.css"
import {ReactNode} from "react"

interface Props {
  children: ReactNode
}

function App({children}: Props){
  return <>
    <p>Navbar</p>
    {children}
    <>Footer</p>
  </>
}

export default App
```

---
