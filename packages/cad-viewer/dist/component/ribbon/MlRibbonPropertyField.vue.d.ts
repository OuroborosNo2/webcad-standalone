import { Component } from 'vue';
/**
 * Visual variants supported by the shared ribbon property field shell.
 */
type RibbonPropertyFieldVariant = 'color' | 'line-type' | 'line-weight';
/**
 * Props shared by ribbon property field wrappers.
 */
interface RibbonPropertyFieldProps {
    /** Icon rendered beside the embedded control. */
    icon: string | Component;
    /** Disables the field while preserving its current value display. */
    disabled?: boolean;
    /** Variant-specific styling hook used by the ribbon layout. */
    variant?: RibbonPropertyFieldVariant;
    /** Optional fixed width for the embedded control area. */
    controlWidth?: string;
}
declare var __VLS_5: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_5) => any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_TypePropsToOption<RibbonPropertyFieldProps>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_TypePropsToOption<RibbonPropertyFieldProps>>> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
declare const _default: __VLS_WithSlots<typeof __VLS_component, __VLS_Slots>;
export default _default;
type __VLS_NonUndefinedable<T> = T extends undefined ? never : T;
type __VLS_TypePropsToOption<T> = {
    [K in keyof T]-?: {} extends Pick<T, K> ? {
        type: import('vue').PropType<__VLS_NonUndefinedable<T[K]>>;
    } : {
        type: import('vue').PropType<T[K]>;
        required: true;
    };
};
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=MlRibbonPropertyField.vue.d.ts.map