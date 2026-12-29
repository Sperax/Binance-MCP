// figlet 1.13 points its "types" at files missing from the npm package, and @types/figlet is now a stub.
declare module "figlet" {
    const figlet: { textSync(text: string, options?: { font?: string }): string }
    export default figlet
}
