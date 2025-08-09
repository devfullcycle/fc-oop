abstract class Logger {
    protected dateFormat (): string
    {
        const now = new Date();
        return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()} ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
    }

    abstract log(message: string): void;
}

class FileLogger extends Logger {
    log(message: string): void {
        console.log(`FileLogger: ${message} ${this.dateFormat()}`);
    }
}

class ConsoleLogger extends Logger {
    log(message: string): void {
        console.log(`ConsoleLogger: ${message} ${this.dateFormat()}`);
    }
}

class DatabaseLogger extends Logger {
    log(message: string): void {
        console.log(`DatabaseLogger: ${message} ${this.dateFormat()}`);
    }
}

class ElasticSearchLogger extends Logger {
    log(message: string): void {
        console.log(`ElasticSearchLogger: ${message} ${this.dateFormat()}`);
    }
}

export {}