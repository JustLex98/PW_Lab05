Pregunta de la página 13

¿Qué significa className en React?

En React, className es el equivalente al atributo class de HTML. La razón por la que se usa className en lugar de class es porque JSX (la sintaxis que usa React) es una extensión de JavaScript. En JavaScript, class es una palabra reservada que se utiliza para definir clases. Para evitar conflictos, React utiliza className para asignar clases de CSS a los elementos, que luego se convierte en un atributo class en el HTML final.

¿Las props tienen un límite?

No existe un límite técnico estricto sobre la cantidad de props que se pueden pasar a un componente. Sin embargo, si un componente necesita una cantidad muy grande de props, suele ser una señal de que el componente tiene demasiadas responsabilidades y es una buena práctica refactorizarlo, ya sea dividiéndolo en componentes más pequeños o agrupando props relacionadas en un objeto.

¿Quién define las props?

Las props son definidas y pasadas por el componente padre al componente hijo. El flujo de datos en React es unidireccional (de padres a hijos). El componente padre es el que "posee" los datos y decide qué información pasar a sus hijos para que se rendericen. El componente hijo recibe estas props y las usa, pero no debe modificarlas.