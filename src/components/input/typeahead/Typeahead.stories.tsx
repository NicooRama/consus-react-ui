import React, {useEffect, useState} from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Typeahead} from './Typeahead';
import {parseArgs} from "../../storybook.utils";
import {TypeaheadProps} from "react-bootstrap-typeahead/types/types";
import {useDebounce} from "../../../hooks/useDebounce";

export default {
    title: 'Typeahead',
    component: Typeahead,
} as ComponentMeta<typeof Typeahead>;

const Template: ComponentStory<typeof Typeahead> = (args: TypeaheadProps) => (
    <Typeahead {...parseArgs(args)} />
)

// Funciona mas o menos la demostracion
const AsyncTemplate: ComponentStory<typeof Typeahead> = (args: TypeaheadProps) => {
    const [options, setOptions] = useState<string[]>([]);
    const [itemsInPage, setItemsInPage] = useState<string[]>([]);
    const [name, setName] = useState('');
    const [debounceName] = useDebounce<string>(name, 300);
    const [pageNumber, setPageNumber] = useState(0);
    const [loading, setLoading] = useState(false);
    const totalPages = 3;

    const changePage = (pageNumber: number) => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            const updatedItems = [];
            for (let i = 0; i < 5; i++) {
                updatedItems.push(`Item ${(i + 1) + ((pageNumber - 1) * 5)}`)
            };
            console.log(updatedItems);
            setItemsInPage(updatedItems);
            setPageNumber(pageNumber + 1);
            //fechear items segun pagina
        }, 1000)
    };

    useEffect(() => {
        if(debounceName === "") return;
        if(pageNumber === 0) {
            changePage(1);
        }
    }, [debounceName])

    useEffect(() => {
        setOptions([...options, ...itemsInPage]);
    }, [itemsInPage])

    const handlePagination = () => {
        if (pageNumber < totalPages) {
            changePage(pageNumber + 1)
        }
    }

    const handleInputChange = (q: string) => {
        setName(q);
    };

    return <Typeahead {...parseArgs(args)}
                      onInputChange={handleInputChange}
                      resultsPerPage={5}
                      onPaginate={handlePagination}
                      loading={loading}
                      options={options}
                      controlledSort={false}
                      type={'async'}
    />
}


const TemplateWithTwoInputs: ComponentStory<typeof Typeahead> = (args: TypeaheadProps) => {
    return <>
        <Typeahead {...parseArgs(args)} />
        <Typeahead {...parseArgs(args)} />
    </>
}

export const Primary = Template.bind({});
export const WithTwoInputs = TemplateWithTwoInputs.bind({});
export const WithObjects = Template.bind({});
export const ControlledSort = Template.bind({});
export const Async = AsyncTemplate.bind({});

const argTypes = {
    multiple: {
        control: {
            type: 'boolean',
        }
    }
};

Primary.argTypes = argTypes;
WithTwoInputs.argTypes = argTypes;

Primary.args = {
    options: ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"]
};

WithTwoInputs.args = {
    options: [{name: "Item 1"}, {name: "Item 2"}, {name: "Item 3"}, {name: "Item 4"}, {name: "Item 5"}],
    labelKey: 'name',
    clearButton: true,
    id: 'typeahead'
}

WithObjects.args = {
    options: [{name: "Item 1"}, {name: "Item 2"}, {name: "Item 3"}, {name: "Item 4"}, {name: "Item 5"}],
    labelKey: 'name',
    clearButton: true,
    id: 'typeahead'
};

ControlledSort.args = {
    options: [{name: 'Frutilla'}, {name: "Banana con chocolate"}, {name: "Chocolate amargo"}, {name: "Chocolate semiamargo"}, {name: "Item 4"}, {name: "Item 5"}],
    labelKey: 'name',
    clearButton: true,
    id: 'typeahead'
};

Async.args = {
    id: 'typeahead',
    emptyLabel: "No hay opciones",
    paginationText: "Mostrar mas resultados",
    promptText: 'Escribí para buscar...',
    searchText: 'Buscando...',
    placeholder: 'Sarasa',
}

WithObjects.argTypes = argTypes;
